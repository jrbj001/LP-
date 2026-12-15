import { notFound } from 'next/navigation'
import { getAssessment } from '@/lib/assessment/registry'
import { SampleView } from '@/components/assessment/sample-view'

export default async function AssessmentSamplePage({
  params,
}: {
  params: Promise<{ clientId: string }>
}) {
  const { clientId } = await params
  const workspace = getAssessment(clientId)
  if (!workspace || !workspace.sample) notFound()
  return <SampleView sample={workspace.sample} basePath={`/adaptive/${workspace.client.slug}`} />
}
