import type { AssessmentProposal } from './types'

export function formatMoney(amount: number, currency: AssessmentProposal['currency']): string {
  const locale = currency === 'BRL' ? 'pt-BR' : currency === 'EUR' ? 'de-DE' : 'en-US'
  return amount.toLocaleString(locale, { style: 'currency', currency, maximumFractionDigits: 0 })
}
