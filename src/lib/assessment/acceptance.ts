// Aceite online da proposta de um assessment: validação e e-mail de aviso.
// Funções puras, sem I/O. A gravação fica em acceptance-store.ts.

import type { AssessmentProposal, AssessmentWorkspace } from './types'
import { formatMoney } from './money'

/**
 * Quem recebe o aviso de aceite de cada cliente. Fica só no servidor: este
 * módulo nunca é importado por componente client.
 */
export const ACCEPTANCE_NOTIFY: Record<string, string[]> = {
  oooagency: ['ze@pixelpulselab.dev', 'marco@pixelpulselab.dev'],
}

export function notifyRecipients(slug: string): string[] {
  return ACCEPTANCE_NOTIFY[slug] ?? []
}

export interface AcceptanceInput {
  name: string
  email: string
  role: string
}

export type AcceptanceValidation =
  | { ok: true; value: AcceptanceInput }
  | { ok: false; error: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''
}

export function validateAcceptance(raw: unknown): AcceptanceValidation {
  const body = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const name = clean(body.name, 120)
  const email = clean(body.email, 160).toLowerCase()
  const role = clean(body.role, 120)

  if (name.length < 3) return { ok: false, error: 'Informe seu nome completo.' }
  if (!EMAIL_PATTERN.test(email)) return { ok: false, error: 'Informe um e-mail válido.' }
  if (role.length < 2) return { ok: false, error: 'Informe seu cargo.' }
  if (body.agree !== true) return { ok: false, error: 'Marque a caixa de aceite para continuar.' }

  return { ok: true, value: { name, email, role } }
}

export interface AcceptanceRecord extends AcceptanceInput {
  slug: string
  amount: number
  currency: AssessmentProposal['currency']
  acceptedAt: Date
  ip?: string | null
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function buildAcceptanceEmail(
  workspace: AssessmentWorkspace,
  record: AcceptanceRecord,
): { subject: string; html: string; text: string } {
  const clientName = workspace.client.name
  const price = formatMoney(record.amount, record.currency)
  const when = record.acceptedAt.toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    dateStyle: 'short',
    timeStyle: 'short',
  })
  const title = workspace.proposal?.title ?? `Assessment · ${clientName}`

  const rows: [string, string][] = [
    ['Cliente', clientName],
    ['Proposta', title],
    ['Valor', price],
    ['Aceito por', record.name],
    ['Cargo', record.role],
    ['E-mail', record.email],
    ['Data e hora', `${when} (Brasília)`],
  ]
  if (record.ip) rows.push(['IP', record.ip])

  const subject = `Aceite recebido: ${clientName} aceitou a proposta do assessment (${price})`

  const text = [
    `${clientName} aceitou a proposta do assessment.`,
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Próximo passo: marcar o kickoff e enviar o NDA e a autorização de dados.',
  ].join('\n')

  const html = `<!doctype html>
<html lang="pt-BR">
  <body style="margin:0;padding:24px;background:#fafaf8;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#171717;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #ececec;border-radius:16px;padding:28px;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#059669;">Aceite recebido</p>
      <h1 style="margin:0 0 18px;font-size:20px;line-height:1.3;">${escapeHtml(clientName)} aceitou a proposta do assessment</h1>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:8px 0;border-top:1px solid #f0f0f0;color:#737373;width:130px;">${escapeHtml(label)}</td><td style="padding:8px 0;border-top:1px solid #f0f0f0;">${escapeHtml(value)}</td></tr>`,
          )
          .join('')}
      </table>
      <p style="margin:20px 0 0;font-size:13px;color:#525252;line-height:1.5;">Próximo passo: marcar o kickoff e enviar o NDA e a autorização de dados.</p>
    </div>
  </body>
</html>`

  return { subject, html, text }
}
