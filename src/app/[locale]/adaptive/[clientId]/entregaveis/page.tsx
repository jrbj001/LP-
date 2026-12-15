import { notFound } from 'next/navigation'
import { getAssessment } from '@/lib/assessment/registry'
import { ScopeView } from '@/components/assessment/scope-view'

export default async function AssessmentScopePage({
  params,
}: {
  params: Promise<{ clientId: string }>
}) {
  const { clientId } = await params
  const workspace = getAssessment(clientId)
  if (!workspace || !workspace.scope) notFound()
  return <ScopeView scope={workspace.scope} basePath={`/adaptive/${workspace.client.slug}`} />
}
