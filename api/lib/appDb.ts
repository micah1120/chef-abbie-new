import { getSupabaseAdmin } from './supabaseAdmin'

export type ContactRow = {
  name: string
  email: string
  message: string
}

export async function insertContactSubmission(
  row: ContactRow,
): Promise<{ stored: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false }

  const { error } = await supabase.from('contact_submissions').insert({
    name: row.name,
    email: row.email,
    message: row.message,
  })

  if (error) {
    console.error('insertContactSubmission', error.message)
    return { stored: false }
  }
  return { stored: true }
}