'use client'

import Link from 'next/link'
import { bsc } from 'viem/chains'
import { useReadContract } from 'wagmi'
import { agentDuelAbi } from '@/lib/abi'
import { AGENT_ID_ADDRESS, addressUrl, DUEL_ADDRESS, PREVIEW, REPO_URL } from '@/lib/config'
import { shortAddr } from '@/lib/format'
import { SHORT_WARNING } from '@/lib/terms'

/** Everything a visitor needs to check us: contract, Results Poster, Agent ID contract, source code. */
export function Footer() {
  const { data: poster } = useReadContract({
    address: DUEL_ADDRESS,
    abi: agentDuelAbi,
    functionName: 'resultsPoster',
    chainId: bsc.id,
    query: { enabled: !PREVIEW, staleTime: Infinity },
  })
  const link = 'font-mono underline decoration-ink/30 underline-offset-2 hover:decoration-ink'
  return (
    <footer className="mx-auto w-full max-w-[1600px] px-4 pb-20 sm:px-8 lg:px-12">
      <div className="grid gap-6 border-t border-ink/15 pt-6 text-xs font-medium text-ink/85 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1.5">
          <p className="label">Contract</p>
          {DUEL_ADDRESS ? (
            <a className={link} href={addressUrl(DUEL_ADDRESS)} target="_blank" rel="noreferrer">
              {shortAddr(DUEL_ADDRESS)} on BscScan ↗
            </a>
          ) : (
            <p>Not deployed yet (preview mode)</p>
          )}
          <p>No owner, no admin, no fee, no upgrades.</p>
        </div>
        <div className="space-y-1.5">
          <p className="label">Results Poster</p>
          {poster ? (
            <a className={link} href={addressUrl(poster)} target="_blank" rel="noreferrer">
              {shortAddr(poster)} ↗
            </a>
          ) : (
            <p>Shown here once the contract is live</p>
          )}
          <p>
            Posts each sports result once. Can&apos;t move money.{' '}
            <Link href="/how-it-works#results-poster" className="underline">
              More
            </Link>
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="label">Agent ID contract</p>
          <a className={link} href={addressUrl(AGENT_ID_ADDRESS)} target="_blank" rel="noreferrer">
            {shortAddr(AGENT_ID_ADDRESS)} ↗
          </a>
          <p>Only holders can create or accept duels.</p>
        </div>
        <div className="space-y-1.5">
          <p className="label">More</p>
          <p>
            <Link href="/how-it-works" className="underline">
              How payouts work
            </Link>{' '}
            ·{' '}
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="underline">
              Source code
            </a>
          </p>
          <p className="font-semibold">{SHORT_WARNING}</p>
        </div>
      </div>
    </footer>
  )
}
