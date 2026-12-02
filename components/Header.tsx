'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PREVIEW } from '@/lib/config'
import { AgentIdBadge } from './AgentIdBadge'
import { ConnectButton } from './ConnectButton'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/create', label: 'Create' },
  { href: '/lobby', label: 'Lobby' },
  { href: '/leaderboard', label: 'Ranks' },
  { href: '/how-it-works', label: 'Rules' },
]

export function Header() {
  const path = usePathname()
  return (
    <header className="sticky top-0 z-40 bg-mist/80 backdrop-blur-md">
      {PREVIEW && (
        <div className="bg-black px-4 py-1.5 text-center text-[11px] uppercase tracking-[0.14em] text-brand">
          Preview mode · Sample duels · Staking opens when the contract is live
        </div>
      )}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-b border-ink/15 py-3">
          <Link href="/" className="logo-link flex items-center gap-2.5" aria-label="AgentDuel home">
            <Logo size={30} />
            <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight">
              Agent<span className="text-gold">Duel</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((n) => {
              const active = n.href === '/' ? path === '/' : path.startsWith(n.href)
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`text-[11px] font-medium uppercase tracking-[0.16em] transition ${active ? 'nav-glow text-ink' : 'text-ink/50 hover:text-ink'}`}
                >
                  {n.label}
                </Link>
              )
            })}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <AgentIdBadge />
            </div>
            <ThemeToggle />
            <ConnectButton />
          </div>
        </div>
        {/* mobile nav */}
        <nav className="flex gap-5 overflow-x-auto py-2 md:hidden">
          {NAV.map((n) => {
            const active = n.href === '/' ? path === '/' : path.startsWith(n.href)
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] ${active ? 'text-ink underline decoration-brand decoration-2 underline-offset-8' : 'text-ink/50'}`}
              >
                {n.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
