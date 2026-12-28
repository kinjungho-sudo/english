import Link from 'next/link'

export const metadata = { title: '개인정보처리방침 — Travel Quest' }

export default function PrivacyPage() {
  return (
    <div className="game-wrap bg-gray-950">
      <div className="game-card bg-gray-950">
        <main className="flex-1 overflow-y-auto px-5 py-8 space-y-4 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>
          <Link href="/" className="text-[12px] font-bold" style={{ color: '#fbbf24' }}>← Travel Quest</Link>
          <h1 className="text-2xl font-black text-white">개인정보처리방침</h1>
          <p>Travel Quest는 여행 영어를 연습하는 학습 앱입니다. 이 안내는 서비스를 플레이스토어와 웹에서 쓸 때 어떤 정보를 다루는지 설명합니다.</p>
          <h2 className="text-white font-bold">수집하는 정보</h2>
          <p>Google 로그인을 쓰면 계정 식별에 필요한 이메일과 프로필 이름을 인증 제공자를 통해 받습니다. 캐릭터 이름, 학습 난이도, 진행 점수, 틀린 표현은 학습 기록으로 저장될 수 있습니다.</p>
          <p>로그인 없이 이 기기에서만 연습하면 진행 상황과 복습 목록은 브라우저 저장소에 남고, 서버로 보내지 않습니다.</p>
          <h2 className="text-white font-bold">이용 목적</h2>
          <p>영어 대화 연습, 진도 복원, 복습 알림에 해당하는 다음 학습 순서, 음성 재생과 번역을 제공하는 데 씁니다. 광고 목적으로 판매하지 않습니다.</p>
          <h2 className="text-white font-bold">마이크</h2>
          <p>말하기 연습은 사용자가 마이크를 허용한 뒤에만 동작합니다. 권한을 거부해도 키보드로 같은 문장을 연습할 수 있습니다.</p>
          <h2 className="text-white font-bold">보관과 삭제</h2>
          <p>기기 저장소의 기록은 브라우저 데이터를 지우면 삭제됩니다. 계정에 저장된 학습 기록의 열람이나 삭제는 로그인한 Google 계정으로 요청할 수 있습니다. 요청은 서비스 운영자가 확인한 뒤 처리합니다.</p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.45)' }}>시행일: 2026-12-28</p>
        </main>
      </div>
    </div>
  )
}
