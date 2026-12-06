'use client'

import { useState } from 'react'
import { useAccount, useDisconnect, useSwitchChain } from 'wagmi'
import { bsc } from 'wagmi/chains'
import { shortAddr } from '@/lib/format'
import { WalletPicker } from './WalletPicker'

/** Opens the wallet picker. No QR code, no pairing code. */
export function ConnectButton() {
  // chainId from useAccount is the wallet's real network. useChainId() only ever reports BNB Chain here.
  const { address, isConnected, chainId } = useAccount()
  const { disconnect } = useDisconnect()
  const { switchChain, isPending: switching } = useSwitchChain()
  const [picking, setPicking] = useState(false)

  if (isConnected && address) {
    if (chainId !== bsc.id) {
      return (
        <button className="btn btn-warn" onClick={() => switchChain({ chainId: bsc.id })} disabled={switching}>
          {switching ? 'Switching…' : 'Switch to BNB Chain'}
        </button>
      )
    }
    return (
      <button className="btn btn-ghost font-mono" onClick={() => disconnect()} title="Disconnect">
        {shortAddr(address)}
      </button>
    )
  }

  return (
    <>
      <button className="btn btn-primary" onClick={() => setPicking(true)}>
        Connect wallet
      </button>
      {picking && <WalletPicker onClose={() => setPicking(false)} />}
    </>
  )
}
