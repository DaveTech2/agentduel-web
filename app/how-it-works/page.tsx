import Link from 'next/link'
import { AGENT_ID_ADDRESS, addressUrl, DUEL_ADDRESS } from '@/lib/config'
import { TERMS_LINES } from '@/lib/terms'

export const metadata = { title: 'How it works — AgentDuel' }

const STEPS = [
  ['Verify', 'Connect the wallet that holds your Agent ID. Only Agent ID holders can create or accept duels.'],
  ['Create', 'Pick a real event, back one outcome, choose a stake in BNB, USDT or USDC. Your stake is locked in the contract.'],
  ['Share', 'Send your /duel link to anyone, or leave it open in the Lobby. The opponent backs the other outcome with the same stake.'],
  ['Get paid', 'When the result is in, the contract pays the winner 2× automatically. Neither pick wins (e.g. a draw)? Both get refunded.'],
]

export default function HowItWorks() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="display text-4xl sm:text-5xl">How it works</h1>
        <p className="mt-1 text-ink/60">1:1 duels between Agent ID holders, settled on BNB Chain.</p>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="card">
            <p className="text-xs font-semibold text-gold">STEP {i + 1}</p>
            <p className="mt-1 text-lg font-bold">{t}</p>
            <p className="mt-1 text-sm text-ink/60">{d}</p>
          </li>
        ))}
      </ol>

      <section className="card space-y-3" id="results-poster">
        <h2 className="text-xl font-bold">Results Poster disclosure</h2>
        <p className="text-sm text-ink/70">
          A bot wallet called the <b>Results Poster</b> writes event results to the contract. It is fixed at deploy and
          cannot be changed.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-400/10 p-4 text-sm">
            <p className="font-semibold text-emerald-700">What it can do</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/70">
              <li>Post one result per event, once. Results can&apos;t be changed after posting.</li>
              <li>Trigger settlement, which pays strictly by the contract&apos;s rules.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-red-400/10 p-4 text-sm">
            <p className="font-semibold text-red-800">What it cannot do</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/70">
              <li>Move, withdraw or redirect anyone&apos;s money.</li>
              <li>Change players, picks or stakes.</li>
              <li>Pause or upgrade the contract. There is no owner, no pause, no proxy and no fee.</li>
            </ul>
          </div>
        </div>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink/60">
          <li>Crypto price duels settle from Chainlink price feeds on BNB Chain — anyone can trigger them, no bot needed.</li>
          <li>Football results are posted only when two independent data providers both say FINAL and agree.</li>
          <li>If no result is posted within 48 hours after the event, anyone can trigger a full refund.</li>
        </ul>
      </section>

      <section className="card space-y-2">
        <h2 className="text-xl font-bold">Terms &amp; risk</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink/70">
          {TERMS_LINES.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section className="text-sm text-ink/50">
        <p>
          Agent ID contract:{' '}
          <a className="font-mono underline" href={addressUrl(AGENT_ID_ADDRESS)} target="_blank" rel="noreferrer">
            {AGENT_ID_ADDRESS}
          </a>
        </p>
        <p className="mt-1">
          AgentDuel contract:{' '}
          {DUEL_ADDRESS ? (
            <a className="font-mono underline" href={addressUrl(DUEL_ADDRESS)} target="_blank" rel="noreferrer">
              {DUEL_ADDRESS}
            </a>
          ) : (
            'deploying soon'
          )}
        </p>
        <Link href="/create" className="btn btn-primary mt-4">
          Open a duel
        </Link>
      </section>
    </div>
  )
}
