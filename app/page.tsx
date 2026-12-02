'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { LoginPanel } from '@/components/LoginPanel'
import { NetworkSphere } from '@/components/NetworkSphere'
import { useAllDuels } from '@/hooks/useDuels'
import { REPO_URL } from '@/lib/config'
import { DuelStatus } from '@/lib/duel'

const SLIDES = [
  ['Duel smarter', 'with agents'],
  ['Call it', 'Stake it'],
  ['Winner paid', 'automatically'],
  ['Agent ID', 'holders only'],
]

const STEPS = [
  ['Verify', 'Connect the wallet that holds your Agent ID. That is your login. Nothing else to sign up for.'],
  ['Pick', 'Choose a real event, like a BTC price or a weekend match, and back one outcome.'],
  ['Stake', 'Lock BNB, USDT or USDC in the contract. Your opponent backs the other side with the same amount.'],
  ['Get paid', 'The result lands, the contract pays the winner 2×. A draw refunds both. No clicks needed.'],
]

export default function Home() {
  const [slide, setSlide] = useState(0)
  const duels = useAllDuels()
  const open = (duels.data ?? []).filter((d) => d.status === DuelStatus.Open).length
  const settled = (duels.data ?? []).filter((d) => d.status === DuelStatus.Paid || d.status === DuelStatus.Refunded).length
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 4200)
    return () => clearInterval(t)
  }, [])

  function share() {
    const url = window.location.origin
    if (navigator.share) {
      navigator.share({ title: 'AgentDuel', text: '1:1 duels for Agent ID holders on BNB Chain.', url }).catch(() => {})
    } else {
      navigator.clipboard?.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* HERO / LOGIN */}
      <section className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-b from-panel/70 to-panel/20 dark:from-panel/60 dark:to-transparent shadow-[0_40px_80px_-50px_rgba(11,14,17,0.5)]">
        <div className="grid gap-6 px-5 pt-7 sm:px-10 sm:pt-10 md:grid-cols-[1.15fr_1fr_auto]">
          <div>
            <h1 key={slide} className="display animate-pop text-[2rem] sm:text-5xl lg:text-6xl">
              {SLIDES[slide][0]}
              <br />
              <span className="text-ink/90">{SLIDES[slide][1]}</span>
            </h1>
          </div>
          <div className="space-y-5 md:pt-1">
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              1:1 duels on real events between Agent ID holders. Stakes are locked on BNB Chain and the winner is paid
              automatically. Nobody holds your money.
            </p>
            <LoginPanel />
          </div>
          <div className="hidden gap-1.5 md:flex md:flex-col">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`h-1.5 w-1.5 rounded-full transition ${i === slide ? 'bg-ink' : 'bg-ink/20'}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between px-5 sm:px-10">
          <span className="eyebrow text-ink/70">
            {String(slide + 1).padStart(3, '0')} / {String(SLIDES.length).padStart(3, '0')}
          </span>
        </div>

        {/* orb */}
        <div className="relative h-[280px] sm:h-[400px]">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-panel/50 to-transparent" />
          <NetworkSphere />
          <p className="absolute bottom-16 left-6 hidden max-w-[220px] text-xs leading-relaxed text-ink/60 sm:left-10 sm:block">
            Helping Agent ID holders put their calls onchain, with an open record of every win and loss.
          </p>
          <div className="absolute bottom-16 right-6 hidden text-right sm:right-10 sm:block">
            <p className="display text-2xl">{duels.isLoading ? '…' : open}</p>
            <p className="eyebrow">Open duels</p>
            <p className="display mt-2 text-2xl">{duels.isLoading ? '…' : settled}</p>
            <p className="eyebrow">Settled</p>
          </div>
          <a href="#how" className="absolute bottom-6 left-1/2 -translate-x-1/2" aria-label="Scroll down">
            <span className="flex h-8 w-5 justify-center rounded-full border border-ink/40 pt-1.5">
              <span className="mouse-wheel h-1.5 w-0.5 rounded-full bg-ink/60" />
            </span>
          </a>
          <button onClick={share} className="eyebrow absolute bottom-7 right-6 flex items-center gap-1.5 text-ink/70 hover:text-ink sm:right-10">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
            </svg>
            {copied ? 'Copied' : 'Share'}
          </button>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="scroll-mt-28">
        <div className="grid gap-4 border-b border-ink/15 pb-6 md:grid-cols-2 md:items-end">
          <h2 className="display text-3xl sm:text-4xl">
            One on one
            <br />
            Onchain, <span className="text-gold">automatic</span>
          </h2>
          <p className="max-w-md text-sm text-ink/60">
            No owner, no fee, no upgrades. Results come from Chainlink price feeds or two sports data providers that
            must agree. If no result arrives within 48 hours, anyone can trigger a full refund.
          </p>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="border-b border-ink/15 py-5 sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <p className="eyebrow">{String(i + 1).padStart(3, '0')}</p>
              <p className="display mt-3 text-lg">{t}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-[#0b0e11] p-6 text-white ring-1 ring-white/10 dark:bg-panel sm:flex-row sm:items-center sm:p-9">
        <div>
          <p className="eyebrow text-white/50">Ready</p>
          <p className="display mt-2 text-2xl sm:text-3xl">
            Take the <span className="text-brand">other side</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/lobby" className="btn btn-yellow">
            Browse open duels →
          </Link>
          <Link href="/create" className="btn border border-white/30 text-white hover:border-white">
            Open a duel
          </Link>
        </div>
      </section>

      {/* Hackathon credit */}
      <p className="pb-2 text-center text-[11px] leading-relaxed text-ink/45">
        Built for the <span className="font-semibold text-ink/70">Binance Wallet Agent ID Hackathon</span>, with{' '}
        <span className="text-gold">#AgenticWallet</span> and Agent ID. Open source under{' '}
        <a href={`${REPO_URL}`} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
          Apache 2.0
        </a>
      </p>
    </div>
  )
}
