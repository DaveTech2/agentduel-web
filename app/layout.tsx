import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Header } from '@/components/Header'
import { Providers } from '@/components/Providers'
import { THEME_SCRIPT } from '@/lib/theme'
import { REPO_URL } from '@/lib/config'
import { SHORT_WARNING } from '@/lib/terms'
import './globals.css'

const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display-face', display: 'swap' })

export const metadata: Metadata = {
  title: 'AgentDuel — 1:1 duels for Agent ID holders',
  description: 'Back an outcome, stake against another Agent ID holder, get paid automatically on BNB Chain.',
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f3f3f1' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <Providers>
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">{children}</main>
          <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
            <div className="flex flex-col gap-3 border-t border-ink/15 pt-6 text-[11px] uppercase tracking-[0.14em] text-ink/50 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-semibold text-ink/70">{SHORT_WARNING}</p>
              <p>
                No owner · No fee · No upgrades ·{' '}
                <Link href="/how-it-works#results-poster" className="underline underline-offset-4">
                  Results Poster
                </Link>{' '}
                ·{' '}
                <a href={REPO_URL} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                  Open source
                </a>
              </p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  )
}
