import Link from 'next/link'

export const metadata = { title: '이용약관 — Travel Quest' }

export default function TermsPage() {
  return (
    <div className="game-wrap bg-gray-950">
      <div className="game-card bg-gray-950">
        <main className="flex-1 overflow-y-auto px-5 py-8 space-y-4 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>
          <Link href="/" className="text-[12px] font-bold" style={{ color: '#fbbf24' }}>← Travel Quest</Link>
          <h1 className="text-2xl font-black text-white">이용약관</h1>
          <p>Travel Quest는 여행에서 쓰는 영어를 게임처럼 연습하는 서비스입니다. 앱을 시작하면 이 약관과 개인정보처리방침에 동의한 것으로 봅니다.</p>
          <h2 className="text-white font-bold">서비스</h2>
          <p>상황 대화, 듣기, 말하기, 결과 카드, 복습을 제공합니다. 학습 피드백은 연습을 돕기 위한 것이며, 시험 점수나 법적 통역을 보장하지 않습니다.</p>
          <h2 className="text-white font-bold">계정</h2>
          <p>Google 로그인을 쓰는 경우 본인 계정을 사용해야 합니다. 로그아웃은 설정의 계정 메뉴에서 할 수 있습니다.</p>
          <h2 className="text-white font-bold">이용자의 책임</h2>
          <p>다른 사람의 계정을 쓰거나 서비스를 방해하는 행위는 제한될 수 있습니다. 여행 중 실제 안내가 필요하면 현장 직원과 공식 정보를 확인하세요.</p>
          <h2 className="text-white font-bold">변경</h2>
          <p>기능이 늘어나면 이 약관의 시행일을 바꿉니다. 계속 이용하면 변경된 약관에 동의하는 것으로 봅니다.</p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.45)' }}>시행일: 2026-12-28</p>
        </main>
      </div>
    </div>
  )
}
