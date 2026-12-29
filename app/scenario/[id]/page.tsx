import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import GameScene from './GameScene'
import { hasSupabaseConfig, LOCAL_GUEST_ID, LOCAL_GUEST_NAME } from '@/lib/config'
import { getStaticScenario, getStaticSteps, resolveDialogueSteps, SCENARIO_KO } from '@/lib/scenarios/data'

export default async function ScenarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  if (!hasSupabaseConfig()) {
    const scenario = getStaticScenario(id)
    const steps = getStaticSteps(id)
    if (!scenario || !steps.length) redirect('/dashboard')
    return (
      <GameScene
        scenario={scenario}
        steps={steps}
        userId={LOCAL_GUEST_ID}
        mistakeStepIds={new Set()}
        characterName={LOCAL_GUEST_NAME}
        avatarEmoji="🧑‍💼"
        difficulty="normal"
        koreanName={SCENARIO_KO[id]?.name}
        koreanLocation={SCENARIO_KO[id]?.location}
      />
    )
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/')

  const [{ data: scenario }, { data: steps }, { data: mistakes }, { data: profile }] = await Promise.all([
    supabase.from('scenarios').select('*').eq('id', id).single(),
    supabase.from('dialogue_steps').select('*').eq('scenario_id', id).order('step_order'),
    supabase
      .from('user_mistakes')
      .select('step_id')
      .eq('user_id', user.id)
      .eq('scenario_id', id)
      .is('mastered_at', null),
    supabase.from('profiles').select('character_name, avatar_emoji, difficulty').eq('id', user.id).single(),
  ])

  const resolvedScenario = getStaticScenario(id) ?? scenario
  const resolvedSteps = resolveDialogueSteps(id, steps)
  if (!resolvedScenario || !resolvedSteps.length) redirect('/dashboard')

  const mistakeStepIds = new Set((mistakes ?? []).map(m => m.step_id))

  return (
    <GameScene
      scenario={resolvedScenario}
      steps={resolvedSteps}
      userId={user.id}
      mistakeStepIds={mistakeStepIds}
      characterName={profile?.character_name ?? ''}
      avatarEmoji={profile?.avatar_emoji ?? '🧑‍💼'}
      difficulty={profile?.difficulty ?? 'normal'}
      koreanName={SCENARIO_KO[id]?.name}
      koreanLocation={SCENARIO_KO[id]?.location}
    />
  )
}
