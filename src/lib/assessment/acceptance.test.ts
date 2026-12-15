import { describe, expect, it } from 'vitest'
import { buildAcceptanceEmail, notifyRecipients, validateAcceptance } from './acceptance'
import { formatMoney } from './money'
import { getAssessment, navForAssessment } from './registry'

const valid = { name: 'Ana Souza', email: 'Ana@Agency.com ', role: 'Sócia', agree: true }

describe('validateAcceptance', () => {
  it('aceita dados válidos e normaliza o e-mail', () => {
    const result = validateAcceptance(valid)
    expect(result).toEqual({
      ok: true,
      value: { name: 'Ana Souza', email: 'ana@agency.com', role: 'Sócia' },
    })
  })

  it('exige a caixa de aceite marcada', () => {
    expect(validateAcceptance({ ...valid, agree: false })).toMatchObject({ ok: false })
    expect(validateAcceptance({ ...valid, agree: 'true' })).toMatchObject({ ok: false })
  })

  it('rejeita nome curto, e-mail inválido e cargo vazio', () => {
    expect(validateAcceptance({ ...valid, name: 'Al' })).toMatchObject({ ok: false })
    expect(validateAcceptance({ ...valid, email: 'sem-arroba' })).toMatchObject({ ok: false })
    expect(validateAcceptance({ ...valid, role: '' })).toMatchObject({ ok: false })
  })

  it('rejeita corpo que não é objeto', () => {
    expect(validateAcceptance(null)).toMatchObject({ ok: false })
    expect(validateAcceptance('texto')).toMatchObject({ ok: false })
  })
})

describe('oooagency', () => {
  const workspace = getAssessment('oooagency')!

  it('avisa Zé e Marco no aceite', () => {
    expect(notifyRecipients('oooagency')).toEqual(['ze@pixelpulselab.dev', 'marco@pixelpulselab.dev'])
  })

  it('usa a senha ooo2026 e o preço fechado de R$ 25.000', () => {
    expect(workspace.password).toBe('ooo2026')
    expect(workspace.proposal?.amount).toBe(25000)
    expect(workspace.proposal?.currency).toBe('BRL')
    expect(formatMoney(25000, 'BRL').replace(/\s/g, ' ')).toBe('R$ 25.000')
  })

  it('tem entregáveis, exemplo e proposta no menu', () => {
    const hrefs = navForAssessment(workspace).map(item => item.href)
    expect(hrefs).toEqual(
      expect.arrayContaining(['/entregaveis', '/exemplo', '/proposta', '/diagnostico', '/adaptive-layer']),
    )
    expect(workspace.scope?.deliverables).toHaveLength(6)
  })

  it('monta o e-mail de aviso com valor e dados de quem aceitou, escapando HTML', () => {
    const email = buildAcceptanceEmail(workspace, {
      slug: 'oooagency',
      name: '<b>Ana</b>',
      email: 'ana@agency.com',
      role: 'Sócia',
      amount: 25000,
      currency: 'BRL',
      acceptedAt: new Date('2026-12-15T13:00:00Z'),
    })
    expect(email.subject).toContain('oooagency')
    expect(email.subject).toContain('25.000')
    expect(email.text).toContain('ana@agency.com')
    expect(email.html).not.toContain('<b>Ana</b>')
    expect(email.html).toContain('&lt;b&gt;Ana&lt;/b&gt;')
  })
})
