import { bsc } from 'viem/chains'

export type KnownWallet = {
  id: string
  name: string
  /** Matches the name or id an installed wallet announces, so it isn't listed twice. */
  match: RegExp
  /** Desktop: where to get the extension. */
  install: string
  /** Phone: link that opens `url` inside the wallet app's own browser. Omit if the wallet has no such link. */
  open?: (url: string) => string
}

const enc = encodeURIComponent

/**
 * Wallets offered even when they aren't detected. Any other installed wallet still shows up by itself (EIP-6963).
 * No WalletConnect here: the hackathon rules out QR codes, so phones open the site inside the wallet app instead.
 */
export const KNOWN_WALLETS: KnownWallet[] = [
  {
    id: 'binance',
    name: 'Binance Wallet',
    match: /binance/i,
    install: 'https://www.binance.com/en/web3wallet',
    // Binance App dApp browser link, meant to match getDeeplink() in @binance/w3w-utils. Test on a real phone after changes.
    open: (url) => {
      const path = btoa('/pages/browser/index')
      const query = btoa(`url=${url}&defaultChainId=${bsc.id}`)
      const app = `bnc://app.binance.com/mp/app?appId=yFK5FCqYprrXDiVFbhyRx7&startPagePath=${path}&startPageQuery=${query}`
      return `https://app.binance.com/en/download?_dp=${enc(btoa(app))}`
    },
  },
  {
    id: 'metamask',
    name: 'MetaMask',
    match: /metamask/i,
    install: 'https://metamask.io/download',
    open: (url) => `https://link.metamask.io/dapp/${url.replace(/^https?:\/\//, '')}`,
  },
  {
    id: 'trust',
    name: 'Trust Wallet',
    match: /trust/i,
    install: 'https://trustwallet.com/download',
    open: (url) => `https://link.trustwallet.com/open_url?coin_id=20000714&url=${enc(url)}`,
  },
  {
    id: 'okx',
    name: 'OKX Wallet',
    match: /okx|okex/i,
    install: 'https://web3.okx.com/download',
    open: (url) => `https://web3.okx.com/download?deeplink=${enc(`okx://wallet/dapp/url?dappUrl=${enc(url)}`)}`,
  },
  {
    id: 'bitget',
    name: 'Bitget Wallet',
    match: /bitget|bitkeep/i,
    install: 'https://web3.bitget.com/en/wallet-download',
    open: (url) => `https://bkcode.vip?action=dapp&url=${enc(url)}`,
  },
  { id: 'rabby', name: 'Rabby', match: /rabby/i, install: 'https://rabby.io' },
]

type Flags = Record<string, unknown>

/** Name for an older wallet that only sets window.ethereum. Null when there is none. */
export function legacyWalletName(): string | null {
  const eth = (window as unknown as { ethereum?: Flags }).ethereum
  if (!eth) return null
  if (eth.isBinance) return 'Binance Wallet'
  if (eth.isTrust || eth.isTrustWallet) return 'Trust Wallet'
  if (eth.isOkxWallet || eth.isOKExWallet) return 'OKX Wallet'
  if (eth.isBitKeep) return 'Bitget Wallet'
  if (eth.isRabby) return 'Rabby'
  if (eth.isMetaMask) return 'MetaMask' // last: many wallets also set this
  return 'Browser wallet'
}

export const isPhone = () =>
  /android|iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) // iPadOS reports itself as a Mac
