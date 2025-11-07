import { createAppKit } from '@reown/appkit/react'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, polygon, optimism, arbitrum, base } from '@reown/appkit/networks'
import type { AppKitNetwork } from '@reown/appkit/networks'
import { QueryClient } from '@tanstack/react-query'

// Get projectId from WalletConnect Cloud (https://cloud.walletconnect.com)
export const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'b56e18d47c72ab683b10814fe9495694'

if (!projectId) {
  throw new Error('Project ID is not defined. Get one at https://cloud.walletconnect.com')
}

// Set up Wagmi adapter
export const networks = [mainnet, polygon, optimism, arbitrum, base] as [AppKitNetwork, ...AppKitNetwork[]]

export const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: true
})

export const queryClient = new QueryClient()

// Create the modal
export const modal = createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata: {
    name: 'Kuru Exchange',
    description: 'Decentralized Token Exchange',
    url: 'https://kuru.exchange',
    icons: ['https://ext.same-assets.com/179707370/336390369.svg']
  },
  features: {
    analytics: true,
    email: false,
    socials: []
  }
})
