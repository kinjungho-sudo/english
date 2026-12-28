import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import DashboardClient from './DashboardClient'
import { hasSupabaseConfig, LOCAL_GUEST_ID, LOCAL_GUEST_NAME } from '@/lib/config'
import { STATIC_SCENARIOS, mergeScenarioCatalog } from '@/lib/scenarios/data'

export default async function DashboardPage() {
  if (!hasSupabaseConfig()) {
    return (
      <DashboardClient
        user={{ id: LOCAL_GUEST_ID } as never}
        characterName={LOCAL_GUEST_NAME}
        avatarEmoji="🧑‍💼"
        difficulty="normal"
        ttsAutoplay={true}
        hintEnabled={true}
        scenarios={STATIC_SCENARIOS}
        progress={[]}
        unmastered={[]}
        mastered={[]}
        localPlay
      />
    )
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/')

  const [{ data: profile }, { data: scenarios }, { data: progress }, { data: unmastered }, { data: mastered }] = await Promise.all([
    supabase.from('profiles').select('character_name, avatar_emoji, difficulty, tts_autoplay, hint_enabled').eq('id', user.id).single(),
    supabase.from('scenarios').select('*').order('order_index'),
    supabase.from('user_progress').select('*').eq('user_id', user.id),
    supabase.from('user_mistakes').select('*').eq('user_id', user.id).is('mastered_at', null),
    supabase.from('user_mistakes').select('*').eq('user_id', user.id).not('mastered_at', 'is', null),
  ])

  // 최초 로그인 시 캐릭터 설정 페이지로
  if (!profile?.character_name) redirect('/setup')

  return (
    <DashboardClient
      user={user}
      characterName={profile.character_name}
      avatarEmoji={profile.avatar_emoji ?? '🧑‍💼'}
      difficulty={profile.difficulty ?? 'normal'}
      ttsAutoplay={profile.tts_autoplay ?? true}
      hintEnabled={profile.hint_enabled ?? true}
      scenarios={mergeScenarioCatalog(scenarios)}
      progress={progress ?? []}
      unmastered={unmastered ?? []}
      mastered={mastered ?? []}
    />
  )
}
