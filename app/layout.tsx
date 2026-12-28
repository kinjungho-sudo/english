import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import OfflineNotice from '@/components/OfflineNotice'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'Travel Quest — AI 여행 영어 게임',
  description: '여행 실전 상황을 직접 말하며 영어를 배우는 AI 게임형 학습 도구',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Travel Quest' },
  applicationName: 'Travel Quest',
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icon-192.png', sizes: '192x192' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-gray-950 text-white antialiased overscroll-none">
        <OfflineNotice />
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  )
}
