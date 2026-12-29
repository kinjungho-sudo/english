import Link from 'next/link'

export const metadata = { title: '오프라인 — Travel Quest' }

export default function OfflinePage() {
  return (
    <div className="game-wrap bg-gray-950">
      <div className="game-card bg-gray-950">
        <main className="flex-1 flex flex-col justify-center px-6 py-10 space-y-4">
          <h1 className="text-2xl font-black text-white">인터넷에 연결되지 않았어요</h1>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
            페이지를 새로 열려면 인터넷이 필요합니다. 이미 열린 대화는 기기에서 채점하고 이어갈 수 있어요. 이 기기에 저장된 진행 상황과 복습 목록은 지워지지 않습니다.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Conversation practice, speech playback, and translation need an internet connection. You can continue when you are back online. Progress saved on this device is kept.
          </p>
          <Link href="/dashboard" className="inline-flex justify-center rounded-xl py-3 font-black text-sm" style={{ background: '#f59e0b', color: '#000' }}>
            상황 선택으로
          </Link>
        </main>
      </div>
    </div>
  )
}
