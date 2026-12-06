'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useConnect, type Connector } from 'wagmi'
import { bsc } from 'wagmi/chains'
import { KNOWN_WALLETS, isPhone, legacyWalletName } from '@/lib/wallets'

const ROW =
  'flex w-full items-center gap-3 rounded-2xl border border-ink/10 bg-panel-2 px-3.5 py-3 text-left transition hover:border-brand'

function WalletIcon({ name, icon }: { name: string; icon?: string }) {
  return icon ? (
    // eslint-disable-next-line @next/next/no-img-element -- data URI supplied by the wallet itself
    <img src={icon.trim()} alt="" className="h-9 w-9 shrink-0 rounded-xl" />
  ) : (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/20 text-sm font-bold" aria-hidden>
      {name[0]}
    </span>
  )
}

function connectError(e: unknown) {
  const err = e as { name?: string; code?: number; message?: string; cause?: { code?: number } }
  const code = err.code ?? err.cause?.code
  if (err.name === 'UserRejectedRequestError' || code === 4001) return 'You cancelled the request. Pick a wallet to try again.'
  if (code === -32002) return 'Your wallet already has a request waiting. Open it to continue.'
  return err.message?.split('\n')[0] || 'Could not connect to that wallet.'
}

/** Choose which wallet to connect. Mount it to open, unmount it to close. */
export function WalletPicker({ onClose }: { onClose: () => void }) {
  const { connectAsync, connectors } = useConnect()
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const attempt = useRef(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current()
    const before = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      before?.focus?.()
    }
  }, [])

  // Wallets that announce themselves (EIP-6963) each get their own connector, with a name and icon.
  // The generic 'injected' one is only for older wallets that just set window.ethereum.
  const announced = connectors.filter((c) => c.id !== 'injected')
  const generic = connectors.find((c) => c.id === 'injected')
  const legacy = announced.length === 0 ? legacyWalletName() : null
  const ready: { connector: Connector; name: string }[] = announced.map((c) => ({ connector: c, name: c.name }))
  if (legacy && generic) ready.push({ connector: generic, name: legacy })

  const phone = isPhone()
  const others = KNOWN_WALLETS.filter(
    (w) => (!phone || w.open) && !ready.some((r) => w.match.test(r.name) || w.match.test(r.connector.id)),
  )

  async function pick(connector: Connector) {
    const mine = ++attempt.current
    setError(null)
    setBusy(connector.uid)
    try {
      await connectAsync({ connector, chainId: bsc.id })
      onCloseRef.current()
    } catch (e) {
      // ignore an old attempt if another wallet was picked meanwhile
      if (mine !== attempt.current) return
      setError(connectError(e))
      setBusy(null)
    }
  }

  // Portal: the header's blur would otherwise trap this fixed overlay inside the header.
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallet-picker-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="animate-pop max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-ink/10 bg-panel p-5 text-ink shadow-2xl sm:rounded-3xl sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="wallet-picker-title" className="display text-xl">
            Choose a wallet
          </h2>
          <button
            ref={closeRef}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/15 text-lg leading-none hover:border-ink"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-brand/15 px-3.5 py-2.5 text-sm font-semibold">
            {error}
          </p>
        )}

        {ready.length > 0 && (
          <div className="mt-4">
            <p className="label">Ready to connect</p>
            <div className="space-y-2">
              {ready.map(({ connector, name }) => (
                <button key={connector.uid} className={ROW} onClick={() => pick(connector)} disabled={busy === connector.uid}>
                  <WalletIcon name={name} icon={connector.icon} />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{name}</span>
                  <span className="shrink-0 text-xs font-medium text-ink/85">
                    {busy === connector.uid ? 'Check your wallet…' : 'Connect'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {others.length > 0 && (
          <div className="mt-4">
            <p className="label">{phone ? 'Open in a wallet app' : 'Get a wallet'}</p>
            <div className="space-y-2">
              {others.map((w) => (
                <a
                  key={w.id}
                  className={ROW}
                  href={phone && w.open ? w.open(window.location.href) : w.install}
                  {...(phone ? {} : { target: '_blank', rel: 'noreferrer' })}
                >
                  <WalletIcon name={w.name} />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{w.name}</span>
                  <span className="shrink-0 text-xs font-medium text-ink/85">{phone ? 'Open' : 'Install'}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {phone && (
          <button
            className="btn btn-ghost mt-4 w-full"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href)
                setCopied(true)
                setTimeout(() => setCopied(false), 1500)
              } catch {
                setError('Could not copy. Copy the link from your address bar.')
              }
            }}
          >
            {copied ? 'Link copied ✓' : 'Copy link for another wallet'}
          </button>
        )}

        <p className="mt-4 text-xs font-medium text-ink/85">
          You can connect any wallet. To play, the wallet you connect must hold an Agent ID.
        </p>
      </div>
    </div>,
    document.body,
  )
}
