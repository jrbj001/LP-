'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { PageShell, PageHeader, Reveal, Badge } from '@/components/adaptive/ui'
import type { AssessmentProposal, AssessmentScope } from '@/lib/assessment/types'
import { formatMoney } from '@/lib/assessment/money'
import { CheckCircle2, FileSignature, Loader2, Wallet } from 'lucide-react'

interface AcceptedState {
  acceptedAt: string
  name: string
}

function acceptedKey(slug: string) {
  return `assessment.${slug}.accepted`
}

export function ProposalAcceptView({
  slug,
  clientName,
  proposal,
  deliverables,
}: {
  slug: string
  clientName: string
  proposal: AssessmentProposal
  deliverables: AssessmentScope['deliverables']
}) {
  const locale = useLocale()
  const base = `/${locale}/adaptive/${slug}`
  const price = formatMoney(proposal.amount, proposal.currency)
  const [accepted, setAccepted] = useState<AcceptedState | null>(null)

  useEffect(() => {
    let active = true
    try {
      const cached = localStorage.getItem(acceptedKey(slug))
      if (cached) setAccepted(JSON.parse(cached) as AcceptedState)
    } catch {
      // armazenamento indisponível: segue só com o estado do servidor
    }
    fetch(`/api/assessment/${slug}/accept`, { cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then((data: { accepted?: boolean; acceptedAt?: string; name?: string } | null) => {
        if (active && data?.accepted && data.acceptedAt && data.name) {
          setAccepted({ acceptedAt: data.acceptedAt, name: data.name })
        }
      })
      .catch(() => undefined)
    return () => { active = false }
  }, [slug])

  const onAccepted = (state: AcceptedState) => {
    setAccepted(state)
    try {
      localStorage.setItem(acceptedKey(slug), JSON.stringify(state))
    } catch {
      // sem armazenamento local: o servidor guarda o aceite
    }
  }

  return (
    <PageShell>
      <PageHeader eyebrow={proposal.eyebrow} title={proposal.title} subtitle={proposal.lead} />

      <Reveal>
        <div className="rounded-2xl border border-black/[0.06] bg-neutral-900 text-white p-8 mb-5">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-4 h-4 text-emerald-400" strokeWidth={1.75} />
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">Investimento</p>
          </div>
          <p className="text-[40px] lg:text-[48px] font-semibold tracking-tight leading-none">{price}</p>
          <p className="text-[13px] text-white/50 mt-3">{proposal.priceNote}</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-black/[0.06] bg-white p-6 mb-5">
          <p className="text-[13px] font-semibold text-neutral-900 mb-3">O que está incluído</p>
          <ul className="space-y-2">
            {proposal.includes.map(item => (
              <li key={item} className="flex gap-2.5 text-[13px] text-neutral-600 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-500" strokeWidth={1.75} />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href={`${base}/entregaveis`}
            className="inline-block mt-4 text-[13px] font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            Ver cada um dos {deliverables.length} entregáveis explicado
          </Link>
          <span className="text-[13px] text-neutral-300 mx-2">·</span>
          <Link
            href={`${base}/exemplo`}
            className="inline-block mt-4 text-[13px] font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            Ver um exemplo do entregável
          </Link>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-black/[0.06] bg-white divide-y divide-black/[0.04] mb-12">
          {proposal.terms.map(row => (
            <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3.5">
              <span className="text-[12px] font-medium text-neutral-500">{row.label}</span>
              <span className="text-[13px] text-neutral-900 text-right max-w-[70%]">{row.value}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        {accepted ? (
          <AcceptedPanel state={accepted} clientName={clientName} afterAcceptance={proposal.afterAcceptance} />
        ) : (
          <AcceptForm slug={slug} proposal={proposal} onAccepted={onAccepted} />
        )}
      </Reveal>
    </PageShell>
  )
}

function AcceptedPanel({
  state, clientName, afterAcceptance,
}: {
  state: AcceptedState
  clientName: string
  afterAcceptance: string[]
}) {
  const when = new Date(state.acceptedAt).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' })
  return (
    <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-7" role="status">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5 text-white" strokeWidth={2} />
        </div>
        <div>
          <p className="text-[18px] font-semibold text-neutral-900 tracking-tight">Proposta aceita</p>
          <p className="text-[12px] text-neutral-500">{clientName} · {state.name} · {when}</p>
        </div>
      </div>
      <p className="text-[13px] font-medium text-neutral-900 mt-5 mb-2">O que acontece agora</p>
      <ol className="space-y-2">
        {afterAcceptance.map((step, i) => (
          <li key={step} className="flex gap-3 text-[13px] text-neutral-700 leading-relaxed">
            <span className="text-[11px] font-mono text-emerald-700 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}

function AcceptForm({
  slug, proposal, onAccepted,
}: {
  slug: string
  proposal: AssessmentProposal
  onAccepted: (state: AcceptedState) => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [agree, setAgree] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setError(null)
    setSubmitting(true)
    try {
      const res = await fetch(`/api/assessment/${slug}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, agree }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string; acceptedAt?: string }
      if (!res.ok) {
        setError(data.error ?? 'Não foi possível registrar o aceite. Tente novamente.')
        return
      }
      onAccepted({ acceptedAt: data.acceptedAt ?? new Date().toISOString(), name: name.trim() })
    } catch {
      setError('Sem conexão. Verifique a internet e tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-black/[0.08] bg-[#fafaf8] px-4 py-3 text-[14px] text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors focus:border-neutral-900/30'

  return (
    <form onSubmit={submit} className="rounded-2xl border border-black/[0.08] bg-white p-7">
      <div className="flex items-center gap-2 mb-1">
        <FileSignature className="w-4 h-4 text-neutral-500" strokeWidth={1.75} />
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">Aceite da proposta</p>
      </div>
      <h2 className="text-[20px] font-semibold tracking-tight text-neutral-900">Aceitar e iniciar o assessment</h2>
      <p className="text-[13px] text-neutral-500 mt-1.5 leading-relaxed">
        Quem aceita precisa ter autoridade para contratar em nome da empresa. A PixelPulseLab é avisada na hora.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
        <label className="block sm:col-span-2">
          <span className="text-[12px] font-medium text-neutral-600">Nome completo</span>
          <input className={`${inputClass} mt-1.5`} value={name} onChange={e => setName(e.target.value)} autoComplete="name" required maxLength={120} />
        </label>
        <label className="block">
          <span className="text-[12px] font-medium text-neutral-600">E-mail</span>
          <input className={`${inputClass} mt-1.5`} type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required maxLength={160} />
        </label>
        <label className="block">
          <span className="text-[12px] font-medium text-neutral-600">Cargo</span>
          <input className={`${inputClass} mt-1.5`} value={role} onChange={e => setRole(e.target.value)} autoComplete="organization-title" required maxLength={120} />
        </label>
      </div>

      <label className="flex items-start gap-3 mt-6 cursor-pointer">
        <input
          type="checkbox"
          checked={agree}
          onChange={e => setAgree(e.target.checked)}
          className="mt-1 w-4 h-4 accent-neutral-900"
        />
        <span className="text-[13px] text-neutral-700 leading-relaxed">{proposal.acceptanceStatement}</span>
      </label>

      {error && (
        <p className="text-[13px] text-rose-600 mt-4" role="alert">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting || !agree}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {submitting ? <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} /> : <CheckCircle2 className="w-4 h-4" strokeWidth={2} />}
        {submitting ? 'Registrando...' : 'Aceitar proposta'}
      </button>
      <div className="mt-4"><Badge tone="muted">Valor: {formatMoney(proposal.amount, proposal.currency)}</Badge></div>
    </form>
  )
}
