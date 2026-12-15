import { notFound } from 'next/navigation'
import { getAssessment } from '@/lib/assessment/registry'
import { ProposalAcceptView } from '@/components/assessment/proposal-accept-view'

export default async function AssessmentProposalPage({
  params,
}: {
  params: Promise<{ clientId: string }>
}) {
  const { clientId } = await params
  const workspace = getAssessment(clientId)
  if (!workspace || !workspace.proposal) notFound()
  return (
    <ProposalAcceptView
      slug={workspace.client.slug}
      clientName={workspace.client.name}
      proposal={workspace.proposal}
      deliverables={workspace.scope?.deliverables ?? []}
    />
  )
}
