'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { PageShell, PageHeader, Reveal, Badge } from '@/components/adaptive/ui'
import type { AssessmentScope, ScopeDeliverable } from '@/lib/assessment/types'
import { ArrowRight, CheckCircle2, Target, Users, XCircle } from 'lucide-react'

export function ScopeView({ scope, basePath }: { scope: AssessmentScope; basePath: string }) {
  const locale = useLocale()
  const base = `/${locale}${basePath}`

  return (
    <PageShell>
      <PageHeader eyebrow={scope.eyebrow} title={scope.title} subtitle={scope.lead} />

      {/* Objetivo */}
      <Reveal>
        <section className="mb-14">
          <SectionTitle icon={Target} eyebrow="O objetivo" title="Cinco resultados que o assessment precisa entregar." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {scope.goals.map((goal, i) => (
              <div key={goal.title} className="rounded-2xl border border-black/[0.06] bg-white p-5">
                <span className="text-[11px] font-mono text-neutral-300">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-[14px] font-semibold text-neutral-900 mt-1">{goal.title}</p>
                <p className="text-[13px] text-neutral-500 mt-1.5 leading-relaxed">{goal.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Fases */}
      <Reveal>
        <section className="mb-14">
          <SectionTitle eyebrow="Como acontece" title="Quatro semanas, quatro etapas." />
          <div className="rounded-2xl border border-black/[0.06] bg-white divide-y divide-black/[0.05] overflow-hidden">
            {scope.phases.map(phase => (
              <div key={phase.id} className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="muted">{phase.window}</Badge>
                  <p className="text-[15px] font-semibold text-neutral-900">{phase.title}</p>
                </div>
                <p className="text-[13px] text-neutral-500 mt-2">{phase.description}</p>
                <ul className="mt-3 space-y-1.5">
                  {phase.activities.map(activity => (
                    <li key={activity} className="flex gap-2 text-[13px] text-neutral-600 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-[7px] flex-shrink-0" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Entregáveis */}
      <Reveal>
        <SectionTitle eyebrow="O que você recebe" title="Seis entregáveis, explicados um a um." />
      </Reveal>
      <div className="space-y-4 mb-14">
        {scope.deliverables.map(deliverable => (
          <DeliverableCard key={deliverable.id} deliverable={deliverable} />
        ))}
      </div>

      <Reveal>
        <Link
          href={`${base}/exemplo`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-6 mb-14 hover:border-emerald-900/25 transition-colors"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-700/70">Quer ver como fica?</p>
            <p className="text-[16px] font-semibold text-neutral-900 mt-1">Veja um exemplo preenchido do entregável.</p>
          </div>
          <ArrowRight className="w-5 h-5 text-emerald-700 group-hover:translate-x-0.5 transition-transform flex-shrink-0" strokeWidth={2} />
        </Link>
      </Reveal>

      {/* Papéis e limites */}
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-14">
          <div className="rounded-2xl border border-black/[0.06] bg-white p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-neutral-500" strokeWidth={1.75} />
              <p className="text-[13px] font-semibold text-neutral-900">O que precisamos da oooagency</p>
            </div>
            <ul className="space-y-2.5">
              {scope.clientRole.map(item => (
                <li key={item} className="flex gap-2 text-[13px] text-neutral-600 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-500" strokeWidth={1.75} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-black/[0.06] bg-[#fafaf8] p-6">
            <div className="flex items-center gap-2 mb-4">
              <XCircle className="w-4 h-4 text-neutral-400" strokeWidth={1.75} />
              <p className="text-[13px] font-semibold text-neutral-900">O que não faz parte do assessment</p>
            </div>
            <ul className="space-y-2.5">
              {scope.outOfScope.map(item => (
                <li key={item} className="flex gap-2 text-[13px] text-neutral-600 leading-relaxed">
                  <span className="text-neutral-300 mt-0.5">·</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Link
          href={`${base}/proposta`}
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white text-[14px] font-medium hover:bg-neutral-800 transition-all"
        >
          Ir para a proposta e o aceite
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
        </Link>
      </Reveal>
    </PageShell>
  )
}

function SectionTitle({
  eyebrow, title, icon: Icon,
}: {
  eyebrow: string
  title: string
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>
}) {
  return (
    <div className="mb-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-700/70 mb-2 flex items-center gap-2">
        {Icon && <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />}
        {eyebrow}
      </p>
      <h2 className="text-[22px] lg:text-[26px] font-semibold tracking-[-0.02em] text-neutral-900">{title}</h2>
    </div>
  )
}

function DeliverableCard({ deliverable }: { deliverable: ScopeDeliverable }) {
  return (
    <Reveal>
      <article className="rounded-2xl border border-black/[0.06] bg-white p-6 lg:p-7">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-[11px] font-mono font-semibold text-neutral-400">{deliverable.id}</span>
          <h3 className="text-[17px] font-semibold text-neutral-900 tracking-tight">{deliverable.title}</h3>
        </div>
        <p className="text-[13px] text-emerald-700/80 italic">{deliverable.question}</p>
        <p className="text-[14px] text-neutral-700 leading-relaxed mt-3">{deliverable.what}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 mb-2">O que vem dentro</p>
            <ul className="space-y-1.5">
              {deliverable.contents.map(item => (
                <li key={item} className="flex gap-2 text-[12px] text-neutral-600 leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-neutral-300" strokeWidth={1.75} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <Fact label="Como é produzido" text={deliverable.how} />
            <Fact label="Formato" text={deliverable.format} />
            <Fact label="Para que serve na decisão" text={deliverable.decision} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Fact({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-black/[0.05] bg-[#fafaf8] p-3">
      <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 mb-1">{label}</p>
      <p className="text-[12px] text-neutral-700 leading-relaxed">{text}</p>
    </div>
  )
}
