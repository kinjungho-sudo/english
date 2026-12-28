import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AdminClient from './AdminClient'
import { hasSupabaseConfig } from '@/lib/config'

export const dynamic = 'force-dynamic'

function isAdmin(email: string | undefined) {
  const adminEmails = (process.env.ADMIN_EMAILS ?? '').split(',').map(e => e.trim())
  return email && adminEmails.includes(email)
}

export default async function AdminPage() {
  if (!hasSupabaseConfig()) redirect('/')
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/')
  if (!isAdmin(user.email)) redirect('/dashboard')

  return <AdminClient userEmail={user.email ?? ''} />
}
