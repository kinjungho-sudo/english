import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import ProfileClient from './ProfileClient'
import { hasSupabaseConfig, LOCAL_GUEST_ID, LOCAL_GUEST_NAME } from '@/lib/config'
import { STATIC_SCENARIOS, mergeScenarioCatalog } from '@/lib/scenarios/data'

export default async function ProfilePage() {
  if (!hasSupabaseConfig()) {
    return (
      <ProfileClient
        user={{ id: LOCAL_GUEST_ID } as never}
        profile={{ character_name: LOCAL_GUEST_NAME, avatar_emoji: '🧑‍💼', difficulty: 'normal', tts_autoplay: true, hint_enabled: true }}
        progress={[]}
        mastered={[]}
        unmastered={[]}
        scenarios={STATIC_SCENARIOS}
        activityDates={[]}
        streak={0}
        localPlay
      />
    )
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/')

  const [
    { data: profile },
    { data: progress },
    { data: mastered },
    { data: allMistakes },
    { data: scenarios },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('user_progress').select('*').eq('user_id', user.id),
    supabase.from('user_mistakes').select('*').eq('user_id', user.id).not('mastered_at', 'is', null),
    supabase.from('user_mistakes').select('*').eq('user_id', user.id).is('mastered_at', null),
    supabase.from('scenarios').select('*').order('order_index'),
  ])

  return (
    <ProfileClient
      user={user}
      profile={profile ?? { character_name: '', avatar_emoji: '🧑‍💼', difficulty: 'normal', tts_autoplay: true, hint_enabled: true }}
      progress={progress ?? []}
      mastered={mastered ?? []}
      unmastered={allMistakes ?? []}
      scenarios={mergeScenarioCatalog(scenarios)}
      activityDates={(profile as { activity_dates?: string[] })?.activity_dates ?? []}
      streak={(profile as { streak_count?: number })?.streak_count ?? 0}
    />
  )
}
