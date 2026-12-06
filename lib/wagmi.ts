import { http, createConfig } from 'wagmi'
import { bsc } from 'wagmi/chains'
import { injected } from '@wagmi/core'
import { RPC_URL } from './config'

// Injected wallets only. Every installed wallet that announces itself (EIP-6963) gets its own connector automatically;
// injected() below covers older ones that only set window.ethereum. The list is shown by components/WalletPicker.
// No walletConnect() -> no QR code anywhere (hackathon rule).
// Imported from @wagmi/core (not wagmi/connectors) so the Coinbase SDK and its optional deps stay out of the bundle.
export const config = createConfig({
  chains: [bsc],
  connectors: [injected({ shimDisconnect: true })],
  multiInjectedProviderDiscovery: true,
  transports: { [bsc.id]: http(RPC_URL) },
  ssr: true,
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}
