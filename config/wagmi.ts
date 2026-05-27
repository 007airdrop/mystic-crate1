import { http, createConfig, createStorage, cookieStorage } from 'wagmi'
import { base } from 'wagmi/chains'
import { baseAccount, injected } from 'wagmi/connectors'
import { Attribution } from 'ox/erc8021'
import { ASSETS } from '@/lib/constants'

export const baseAccountConnector = baseAccount({
  appName: 'Mystic Crate',
  appLogoUrl: ASSETS.icon,
})

export const injectedConnector = injected()

// Builder Code from base.dev → Settings → Builder Codes
export const builderDataSuffix = Attribution.toDataSuffix({
  codes: ['bc_74e5v3q'],
})

export const config = createConfig({
  chains: [base],
  connectors: [baseAccountConnector, injectedConnector],
  storage: createStorage({ storage: cookieStorage }),
  ssr: true,
  transports: {
    [base.id]: http('https://mainnet.base.org'),
  },
  dataSuffix: builderDataSuffix,
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}
