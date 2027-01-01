import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "E-Sign | POSTCABINETS",
  description: "Prepare documents, add signers, and collect signatures by link. 文書に署名者を割り当て、リンクから署名を集める電子署名アプリです。",
  openGraph: {
    title: "E-Sign",
    description: "Prepare documents, add signers, and collect signatures by link. 文書に署名者を割り当て、リンクから署名を集める電子署名アプリです。",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
