'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

type Lang = 'ko' | 'en'

const copy = {
  ko: {
    back: '← Travel Quest',
    title: '개인정보처리방침',
    switchTo: 'English',
    intro:
      'Travel Quest는 여행 영어를 연습하는 학습 앱입니다. 이 안내는 플레이스토어 앱과 웹(https://english-rho-seven.vercel.app)에서 어떤 정보를 다루는지 사실대로 설명합니다.',
    collectTitle: '수집하는 정보',
    collect: [
      'Google 로그인을 쓰면 계정 식별에 필요한 이메일과 프로필 이름을 인증 제공자(Supabase Auth / Google)를 통해 받습니다. 캐릭터 이름, 학습 난이도, 진행 점수, 틀린 표현, 대화 기록은 학습을 이어가기 위해 서버에 저장될 수 있습니다.',
      '로그인 없이 이 기기에서만 연습하면 진행 상황, 복습 목록, 오늘 학습량, 이어하기 위치, 음소거, 말하기 속도, 튜토리얼·온보딩 여부는 브라우저 저장소(localStorage / sessionStorage)에 남고, 그 자체로는 서버 계정에 올라가지 않습니다.',
    ],
    purposeTitle: '이용 목적',
    purpose:
      '영어 대화 연습, 진도 복원, 다음 학습 순서, 음성 재생과 번역을 제공하는 데 씁니다. 광고 목적으로 판매하지 않습니다.',
    micTitle: '마이크와 음성',
    mic: [
      '말하기 연습은 사용자가 마이크를 허용한 뒤에만 동작합니다. 권한을 거부해도 키보드로 같은 문장을 연습할 수 있습니다.',
      '앱은 원본 녹음 파일을 우리 서버에 저장하지 않습니다. 음성은 기기·브라우저의 음성 인식 기능(Web Speech API)이 글자로 바꿉니다. Android·Chrome 환경에서는 이 과정에서 기기 제조사 또는 Google의 음성 인식 서비스로 음성이 전달될 수 있습니다.',
      '인식된 문장(글자)은 채점을 위해 Travel Quest 서버(/api/chat)로 전송됩니다. 서버에 AI 키가 설정되어 있으면 그 글자가 Anthropic 등 외부 AI 서비스로 전달되어 피드백을 만들 수 있습니다. 키가 없으면 서버의 로컬 채점 규칙을 사용합니다.',
    ],
    apiTitle: '외부 서비스',
    api: [
      '호스팅: Vercel. 앱 화면과 API가 이 주소에서 제공됩니다.',
      '로그인·학습 기록: Supabase. Google 로그인과 계정 진도, 오답, 대화 로그를 저장할 수 있습니다.',
      '답변 평가·번역: Anthropic API. 학습자 문장, NPC 대사, 힌트가 전달될 수 있습니다.',
      'NPC 음성 재생: OpenAI TTS. NPC가 말할 영어 문장이 전달됩니다. 학습자 마이크 원본은 보내지 않습니다.',
      '음성 인식: 브라우저/운영체제 제공 기능. 위 마이크 항목을 참고하세요.',
    ],
    localTitle: '기기에 남는 정보',
    local:
      '게스트 진행(tq_local_progress), 복습(tq_local_mistakes), 이어하기(tq_local_session), 오늘 학습(tq_local_daily), 음소거(tq_muted), 말하기 속도(tq_tts_rate), 튜토리얼(sq_tutorial_done), 온보딩(sq_onboarded)이 이 기기 저장소에 남을 수 있습니다.',
    keepTitle: '보관과 삭제',
    keep: [
      '기기 저장소의 기록은 브라우저 데이터 또는 앱 데이터를 지우면 삭제됩니다.',
      '계정에 저장된 학습 기록의 열람이나 삭제는 로그인한 Google 계정으로 요청할 수 있습니다. 요청은 서비스 운영자가 확인한 뒤 처리합니다.',
    ],
    childrenTitle: '아동',
    children:
      '이 서비스는 일반 여행 영어 학습용입니다. 만 14세 미만 아동의 개인정보를 고의로 수집하지 않습니다.',
    changeTitle: '변경',
    change: '다루는 정보가 바뀌면 이 방침의 시행일을 바꿉니다.',
    date: '시행일: 2026-12-28',
  },
  en: {
    back: '← Travel Quest',
    title: 'Privacy Policy',
    switchTo: '한국어',
    intro:
      'Travel Quest is a travel English practice app. This notice describes the information handled by the Play Store app and the website (https://english-rho-seven.vercel.app).',
    collectTitle: 'Information we handle',
    collect: [
      'If you sign in with Google, we receive the email address and profile name needed to identify the account through the auth provider (Supabase Auth / Google). Character name, difficulty, progress scores, missed expressions, and conversation logs may be stored on the server so you can continue learning.',
      'If you practice only on this device without signing in, progress, review lists, daily practice, resume position, mute, speech rate, and tutorial/onboarding flags stay in browser storage (localStorage / sessionStorage) and are not uploaded to a server account by themselves.',
    ],
    purposeTitle: 'Why we use it',
    purpose:
      'We use this information to run speaking practice, restore progress, choose the next review, play speech, and show translations. We do not sell it for advertising.',
    micTitle: 'Microphone and speech',
    mic: [
      'Speaking practice works only after you allow the microphone. If you deny permission, you can still type the same sentence.',
      'The app does not store raw microphone recordings on our server. Speech is converted to text by the device or browser speech recognition feature (Web Speech API). On Android and Chrome, that process may send audio to the device maker or Google speech recognition service.',
      'The recognized sentence (text) is sent to the Travel Quest server (/api/chat) for scoring. If an AI key is configured, that text may be sent to an external AI service such as Anthropic to create feedback. If no key is configured, the server uses local scoring rules.',
    ],
    apiTitle: 'External services',
    api: [
      'Hosting: Vercel. The app screens and APIs are served from this host.',
      'Sign-in and learning records: Supabase. Google sign-in and account progress, mistakes, and chat logs may be stored.',
      'Answer scoring and translation: Anthropic API. Learner sentences, NPC lines, and hints may be sent.',
      'NPC speech playback: OpenAI TTS. English NPC lines are sent. Learner microphone audio is not sent.',
      'Speech recognition: provided by the browser or operating system. See the microphone section above.',
    ],
    localTitle: 'Information kept on the device',
    local:
      'Guest progress (tq_local_progress), review items (tq_local_mistakes), resume state (tq_local_session), daily practice (tq_local_daily), mute (tq_muted), speech rate (tq_tts_rate), tutorial (sq_tutorial_done), and onboarding (sq_onboarded) may stay in this device’s storage.',
    keepTitle: 'Retention and deletion',
    keep: [
      'Records in device storage are removed when you clear browser data or app data.',
      'You can ask to view or delete learning records stored with your signed-in Google account. The operator reviews and processes the request.',
    ],
    childrenTitle: 'Children',
    children:
      'This service is for general travel English practice. We do not knowingly collect personal information from children under 14.',
    changeTitle: 'Changes',
    change: 'If the information we handle changes, we will update the effective date of this policy.',
    date: 'Effective date: 2026-12-28',
  },
} as const

export default function PrivacyClient() {
  const [lang, setLang] = useState<Lang>('ko')
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="game-wrap bg-gray-950">
      <div className="game-card bg-gray-950">
        <main className="flex-1 overflow-y-auto px-5 py-8 space-y-4 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="text-[12px] font-bold" style={{ color: '#fbbf24' }}>{t.back}</Link>
            <button
              type="button"
              onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
              className="text-[12px] font-bold underline"
              style={{ color: '#fbbf24' }}
            >
              {t.switchTo}
            </button>
          </div>
          <h1 className="text-2xl font-black text-white">{t.title}</h1>
          <p>{t.intro}</p>
          <h2 className="text-white font-bold">{t.collectTitle}</h2>
          {t.collect.map(p => <p key={p}>{p}</p>)}
          <h2 className="text-white font-bold">{t.purposeTitle}</h2>
          <p>{t.purpose}</p>
          <h2 className="text-white font-bold">{t.micTitle}</h2>
          {t.mic.map(p => <p key={p}>{p}</p>)}
          <h2 className="text-white font-bold">{t.apiTitle}</h2>
          <ul className="list-disc pl-5 space-y-1">
            {t.api.map(p => <li key={p}>{p}</li>)}
          </ul>
          <h2 className="text-white font-bold">{t.localTitle}</h2>
          <p>{t.local}</p>
          <h2 className="text-white font-bold">{t.keepTitle}</h2>
          {t.keep.map(p => <p key={p}>{p}</p>)}
          <h2 className="text-white font-bold">{t.childrenTitle}</h2>
          <p>{t.children}</p>
          <h2 className="text-white font-bold">{t.changeTitle}</h2>
          <p>{t.change}</p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.45)' }}>{t.date}</p>
        </main>
      </div>
    </div>
  )
}
