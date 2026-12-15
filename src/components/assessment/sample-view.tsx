'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { PageShell, PageHeader, Reveal, Badge } from '@/components/adaptive/ui'
import type { AssessmentSample, SampleOpportunity } from '@/lib/assessment/types'
import { ArrowRight, Info } from 'lucide-react'

const LEVEL_STYLE: Record<SampleOpportunity['impact'], string> = {
  Alto: 'bg-emerald-50 text-emerald-700',
  Médio: 'bg-amber-50 text-amber-800',
  Baixo: 'bg-black/[0.05] text-neutral-500',
}

const EFFORT_STYLE: Record<SampleOpportunity['effort'], string> = {
  Baixo: 'bg-emerald-50 text-emerald-700',
  Médio: 'bg-amber-50 text-amber-800',
  Alto: 'bg-rose-50 text-rose-700',
}

const KIND_STYLE: Record<SampleOpportunity['kind'], string> = {
  IA: 'bg-violet-50 text-violet-700',
  Automação: 'bg-sky-50 text-sky-700',
  Tecnologia: 'bg-neutral-900 text-white',
  'Health check': 'bg-black/[0.05] text-neutral-600',
}

export function SampleView({ sample, basePath }: { sample: AssessmentSample; basePath: string }) {
  const locale = useLocale()
  const base = `/${locale}${basePath}`

  return (
    <PageShell>
      <PageHeader eyebrow={sample.eyebrow} title={sample.title} subtitle={sample.lead} />

      <Reveal>
        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/60 p-5 mb-3 flex gap-3">
          <Info className="w-4 h-4 text-amber-700 mt-0.5 flex-shrink-0" strokeWidth={1.75} />
          <div>
            <p className="text-[13px] font-semibold text-neutral-900">{sample.disclaimer}</p>
            <p className="text-[12px] text-neutral-600 mt-1.5 leading-relaxed">{sample.scenario}</p>
          </div>
        </div>
      </Reveal>

      {/* 1. Health Check */}
      <Reveal>
        <Heading index="1" eyebrow="E1 · Health Check" title="Onde a operação está hoje." />
        <div className="rounded-2xl border border-black/[0.06] bg-white overflow-hidden mb-14">
          <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] border-b border-black/[0.05]">
            <div className="bg-neutral-900 text-white p-6 flex flex-col justify-center">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/40">Adaptive Index™</p>
              <p className="text-[34px] font-semibold tracking-tight leading-none mt-2">{sample.scorecard.overall}</p>
            </div>
            <p className="p-6 text-[13px] text-neutral-600 leading-relaxed">{sample.scorecard.summary}</p>
          </div>
          <div className="divide-y divide-black/[0.05]">
            {sample.scorecard.items.map(item => (
              <div key={item.dimension} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-6 py-4">
                <p className="text-[14px] font-medium text-neutral-900 w-48 flex-shrink-0">{item.dimension}</p>
                <ScoreDots score={item.score} />
                <p className="text-[12px] text-neutral-500 flex-1 min-w-[220px] leading-relaxed">{item.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 2. Mapa de oportunidades */}
      <Reveal>
        <Heading index="2" eyebrow="E3 · Mapa de Oportunidades" title="Onde vale investir, em ordem." />
      </Reveal>
      <div className="space-y-3 mb-14">
        {sample.opportunities.map(opportunity => (
          <Reveal key={opportunity.id}>
            <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-mono font-semibold text-neutral-400">{opportunity.id}</span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${KIND_STYLE[opportunity.kind]}`}>{opportunity.kind}</span>
                <span className="text-[11px] text-neutral-400">{opportunity.area}</span>
              </div>
              <p className="text-[15px] font-semibold text-neutral-900">{opportunity.title}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${LEVEL_STYLE[opportunity.impact]}`}>Impacto {opportunity.impact.toLowerCase()}</span>
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${EFFORT_STYLE[opportunity.effort]}`}>Esforço {opportunity.effort.toLowerCase()}</span>
                <span className="text-[11px] font-mono text-neutral-500">{opportunity.gain}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <Fact label="Hoje" text={opportunity.today} />
                <Fact label="Proposta" text={opportunity.proposal} tone="emerald" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* 3. Ficha do quick win */}
      <Reveal>
        <Heading index="3" eyebrow="E4 · Ficha de quick win" title={sample.spotlight.title} />
        <div className="rounded-2xl border border-black/[0.06] bg-white p-6 lg:p-7 mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] font-mono font-semibold text-neutral-400">{sample.spotlight.id}</span>
            <Badge tone="green">Pronto para contratar</Badge>
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 mb-1.5">O problema</p>
          <p className="text-[14px] text-neutral-700 leading-relaxed">{sample.spotlight.problem}</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            <Flow title="Antes" steps={sample.spotlight.flowBefore} tone="before" />
            <Flow title="Depois" steps={sample.spotlight.flowAfter} tone="after" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            {sample.spotlight.result.map(item => (
              <div key={item.label} className="rounded-xl bg-neutral-900 text-white p-4">
                <p className="text-[20px] font-semibold tracking-tight leading-none">{item.value}</p>
                <p className="text-[11px] text-white/50 mt-2 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 mb-2">Riscos e como tratamos</p>
              <ul className="space-y-1.5">
                {sample.spotlight.risks.map(risk => (
                  <li key={risk} className="flex gap-2 text-[12px] text-neutral-600 leading-relaxed">
                    <span className="text-neutral-300 mt-0.5">·</span>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>
            <Fact label="Próximo passo" text={sample.spotlight.nextStep} tone="emerald" />
          </div>
        </div>
      </Reveal>

      {/* 4. Roadmap */}
      <Reveal>
        <Heading index="4" eyebrow="E5 · Roadmap 30-60-90" title="Por onde começar e o que vem depois." />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-14">
          {sample.roadmap.map((stage, i) => (
            <div key={stage.window} className="rounded-2xl border border-black/[0.06] bg-white p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-[11px] font-semibold flex items-center justify-center">{i + 1}</span>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">{stage.window}</p>
              </div>
              <p className="text-[15px] font-semibold text-neutral-900">{stage.title}</p>
              <ul className="mt-3 space-y-2">
                {stage.items.map(item => (
                  <li key={item} className="flex gap-2 text-[12px] text-neutral-600 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-[6px] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`${base}/entregaveis`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/[0.1] text-neutral-700 text-[14px] font-medium hover:bg-black/[0.02] transition-all"
          >
            Voltar aos entregáveis
          </Link>
          <Link
            href={`${base}/proposta`}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white text-[14px] font-medium hover:bg-neutral-800 transition-all"
          >
            Ir para a proposta e o aceite
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
          </Link>
        </div>
      </Reveal>
    </PageShell>
  )
}

function Heading({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <div className="mb-6 mt-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-700/70 mb-2">
        {index} — {eyebrow}
      </p>
      <h2 className="text-[22px] lg:text-[26px] font-semibold tracking-[-0.02em] text-neutral-900 max-w-2xl">{title}</h2>
    </div>
  )
}

function ScoreDots({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Nota ${score} de 5`}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={`w-5 h-1.5 rounded-full ${n <= score ? 'bg-neutral-900' : 'bg-neutral-200'}`} />
      ))}
      <span className="text-[12px] font-mono text-neutral-500 ml-2">{score}/5</span>
    </div>
  )
}

function Fact({ label, text, tone = 'neutral' }: { label: string; text: string; tone?: 'neutral' | 'emerald' }) {
  const styles = tone === 'emerald' ? 'bg-emerald-50/70 border-emerald-900/10' : 'bg-[#fafaf8] border-black/[0.05]'
  return (
    <div className={`rounded-xl border p-3 ${styles}`}>
      <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 mb-1">{label}</p>
      <p className="text-[12px] text-neutral-700 leading-relaxed">{text}</p>
    </div>
  )
}

function Flow({ title, steps, tone }: { title: string; steps: string[]; tone: 'before' | 'after' }) {
  const styles = tone === 'after' ? 'border-emerald-900/10 bg-emerald-50/50' : 'border-black/[0.06] bg-[#fafaf8]'
  return (
    <div className={`rounded-xl border p-4 ${styles}`}>
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500 mb-3">{title}</p>
      <ol className="space-y-2">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-2.5 text-[12px] text-neutral-700 leading-relaxed">
            <span className="text-[11px] font-mono text-neutral-400 mt-px">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
