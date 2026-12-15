// Envio de e-mail transacional via API REST do Resend (sem SDK).
// Env: RESEND_API_KEY (obrigatória) e ASSESSMENT_EMAIL_FROM (remetente verificado).

const RESEND_ENDPOINT = 'https://api.resend.com/emails'
const SEND_TIMEOUT_MS = 10_000

export interface EmailMessage {
  to: string[]
  subject: string
  html: string
  text: string
  replyTo?: string
}

export type EmailResult =
  | { ok: true; id: string | null }
  | { ok: false; error: string }

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim())
}

export function defaultSender(): string {
  return process.env.ASSESSMENT_EMAIL_FROM?.trim() || 'PixelPulseLab <onboarding@resend.dev>'
}

export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) return { ok: false, error: 'RESEND_API_KEY não configurada' }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: defaultSender(),
        to: message.to,
        subject: message.subject,
        html: message.html,
        text: message.text,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })

    const payload = (await response.json().catch(() => ({}))) as { id?: string; message?: string }
    if (!response.ok) {
      return { ok: false, error: `Resend ${response.status}: ${payload.message ?? 'falha ao enviar'}` }
    }
    return { ok: true, id: payload.id ?? null }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'falha ao enviar e-mail' }
  }
}
