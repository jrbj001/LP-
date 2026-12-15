import { NextResponse } from 'next/server'
import { getAssessment } from '@/lib/assessment/registry'
import {
  buildAcceptanceEmail,
  notifyRecipients,
  validateAcceptance,
  type AcceptanceRecord,
} from '@/lib/assessment/acceptance'
import {
  acceptanceStoreAvailable,
  findAcceptance,
  markNotified,
  saveAcceptance,
  type StoredAcceptance,
} from '@/lib/assessment/acceptance-store'
import { isEmailConfigured, sendEmail } from '@/lib/email/resend'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ clientId: string }> }

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

/** Estado do aceite, para a página mostrar "aceito" ao reabrir. Não expõe o e-mail. */
export async function GET(_req: Request, { params }: Params) {
  const { clientId } = await params
  const workspace = getAssessment(clientId)
  if (!workspace?.proposal) return fail('Proposta não encontrada', 404)

  try {
    const existing = await findAcceptance(workspace.client.slug)
    if (!existing) return NextResponse.json({ accepted: false })
    return NextResponse.json({
      accepted: true,
      acceptedAt: existing.acceptedAt.toISOString(),
      name: existing.name,
    })
  } catch (error) {
    console.error('[assessment/accept] GET', error)
    return NextResponse.json({ accepted: false })
  }
}

export async function POST(req: Request, { params }: Params) {
  const { clientId } = await params
  const workspace = getAssessment(clientId)
  if (!workspace?.proposal) return fail('Proposta não encontrada', 404)

  const recipients = notifyRecipients(workspace.client.slug)
  if (recipients.length === 0) return fail('Aceite online indisponível para este cliente', 503)

  const canStore = acceptanceStoreAvailable()
  if (!canStore && !isEmailConfigured()) {
    console.error('[assessment/accept] sem banco e sem RESEND_API_KEY: aceite não pode ser registrado')
    return fail('Aceite online indisponível no momento. Fale com a PixelPulseLab.', 503)
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return fail('Requisição inválida', 400)
  }

  const validation = validateAcceptance(body)
  if (!validation.ok) return fail(validation.error, 400)
  const { name, email, role } = validation.value

  const { proposal, client } = workspace
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null
  const userAgent = req.headers.get('user-agent')?.slice(0, 300) || null

  let acceptedAt = new Date()

  if (canStore) {
    try {
      const { created, record } = await saveAcceptance({
        slug: client.slug,
        name,
        email,
        role,
        amount: proposal.amount,
        currency: proposal.currency,
        ip,
        userAgent,
      })
      acceptedAt = record.acceptedAt
      // Já aceito antes: devolve o estado e só reenvia o aviso se ele nunca chegou.
      if (!created) return handleExisting({ record, recipients, workspace })
    } catch (error) {
      console.error('[assessment/accept] falha ao gravar', error)
      if (!isEmailConfigured()) return fail('Não foi possível registrar o aceite. Tente novamente.', 500)
    }
  }

  const record: AcceptanceRecord = {
    slug: client.slug,
    name,
    email,
    role,
    amount: proposal.amount,
    currency: proposal.currency,
    acceptedAt,
    ip,
  }

  const notified = await notify(workspace, record, recipients, email, canStore)
  return NextResponse.json({
    ok: true,
    accepted: true,
    alreadyAccepted: false,
    acceptedAt: acceptedAt.toISOString(),
    notified,
  })
}

async function handleExisting(args: {
  record: StoredAcceptance
  recipients: string[]
  workspace: NonNullable<ReturnType<typeof getAssessment>>
}) {
  const { record, recipients, workspace } = args
  let notified = record.notifiedAt !== null
  if (!notified) {
    notified = await notify(
      workspace,
      {
        slug: record.slug,
        name: record.name,
        email: record.email,
        role: record.role,
        amount: record.amount,
        currency: record.currency,
        acceptedAt: record.acceptedAt,
      },
      recipients,
      record.email,
      true,
    )
  }
  return NextResponse.json({
    ok: true,
    accepted: true,
    alreadyAccepted: true,
    acceptedAt: record.acceptedAt.toISOString(),
    notified,
  })
}

async function notify(
  workspace: NonNullable<ReturnType<typeof getAssessment>>,
  record: AcceptanceRecord,
  recipients: string[],
  replyTo: string,
  canStore: boolean,
): Promise<boolean> {
  const message = buildAcceptanceEmail(workspace, record)
  const result = await sendEmail({ to: recipients, replyTo, ...message })

  if (result.ok) {
    if (canStore) await markNotified(record.slug, null).catch(err => console.error('[assessment/accept] markNotified', err))
    return true
  }

  console.error(`[assessment/accept] aviso por e-mail falhou (${record.slug}): ${result.error}`)
  if (canStore) await markNotified(record.slug, result.error).catch(err => console.error('[assessment/accept] markNotified', err))
  return false
}
