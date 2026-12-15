import 'server-only'

import { getDb, hasDatabase } from '@/lib/postgres'
import type { AssessmentProposal } from './types'

export interface StoredAcceptance {
  slug: string
  name: string
  email: string
  role: string
  amount: number
  currency: AssessmentProposal['currency']
  acceptedAt: Date
  notifiedAt: Date | null
  notifyError: string | null
}

interface AcceptanceRow {
  slug: string
  name: string
  email: string
  role: string
  amount: number
  currency: AssessmentProposal['currency']
  accepted_at: Date
  notified_at: Date | null
  notify_error: string | null
}

let schemaReady: Promise<void> | null = null

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    const sql = getDb()
    schemaReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS assessment_acceptances (
          slug         text PRIMARY KEY,
          name         text NOT NULL,
          email        text NOT NULL,
          role         text NOT NULL,
          amount       integer NOT NULL,
          currency     text NOT NULL,
          ip           text,
          user_agent   text,
          accepted_at  timestamptz NOT NULL DEFAULT now(),
          notified_at  timestamptz,
          notify_error text
        )
      `
    })().catch(error => {
      schemaReady = null
      throw error
    })
  }
  return schemaReady
}

function toStored(row: AcceptanceRow): StoredAcceptance {
  return {
    slug: row.slug,
    name: row.name,
    email: row.email,
    role: row.role,
    amount: row.amount,
    currency: row.currency,
    acceptedAt: row.accepted_at,
    notifiedAt: row.notified_at,
    notifyError: row.notify_error,
  }
}

export function acceptanceStoreAvailable(): boolean {
  return hasDatabase()
}

export async function findAcceptance(slug: string): Promise<StoredAcceptance | null> {
  if (!hasDatabase()) return null
  await ensureSchema()
  const sql = getDb()
  const rows = await sql<AcceptanceRow[]>`SELECT * FROM assessment_acceptances WHERE slug = ${slug}`
  return rows[0] ? toStored(rows[0]) : null
}

/** Grava o aceite. Retorna `created: false` se esse cliente já tinha aceitado. */
export async function saveAcceptance(input: {
  slug: string
  name: string
  email: string
  role: string
  amount: number
  currency: AssessmentProposal['currency']
  ip: string | null
  userAgent: string | null
}): Promise<{ created: boolean; record: StoredAcceptance }> {
  await ensureSchema()
  const sql = getDb()
  const inserted = await sql<AcceptanceRow[]>`
    INSERT INTO assessment_acceptances (slug, name, email, role, amount, currency, ip, user_agent)
    VALUES (${input.slug}, ${input.name}, ${input.email}, ${input.role}, ${input.amount}, ${input.currency}, ${input.ip}, ${input.userAgent})
    ON CONFLICT (slug) DO NOTHING
    RETURNING *
  `
  if (inserted[0]) return { created: true, record: toStored(inserted[0]) }

  const existing = await sql<AcceptanceRow[]>`SELECT * FROM assessment_acceptances WHERE slug = ${input.slug}`
  return { created: false, record: toStored(existing[0]) }
}

export async function markNotified(slug: string, error: string | null): Promise<void> {
  if (!hasDatabase()) return
  await ensureSchema()
  const sql = getDb()
  if (error) {
    await sql`UPDATE assessment_acceptances SET notify_error = ${error} WHERE slug = ${slug}`
  } else {
    await sql`UPDATE assessment_acceptances SET notified_at = now(), notify_error = NULL WHERE slug = ${slug}`
  }
}
