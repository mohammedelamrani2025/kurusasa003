"use client";

import { useAppKit } from '@reown/appkit/react'

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WalletModal({ isOpen, onClose }: WalletModalProps) {
  const { open } = useAppKit()

  if (!isOpen) return null;

  const handleWalletConnect = () => {
    open()
    onClose()
  }

  const handleMetaMask = async () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' })
        onClose()
      } catch (error) {
        console.error('MetaMask connection error:', error)
      }
    } else {
      open()
      onClose()
    }
  }

  const handlePhantom = async () => {
    if (typeof window !== 'undefined' && window.phantom?.ethereum) {
      try {
        await window.phantom.ethereum.request({ method: 'eth_requestAccounts' })
        onClose()
      } catch (error) {
        console.error('Phantom connection error:', error)
      }
    } else {
      window.open('https://phantom.app/', '_blank')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        className="mx-auto grid w-full max-w-[30rem] rounded-2xl bg-card p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="-mx-6 mb-5 flex flex-col space-y-1.5 border-b border-dashed border-border px-6 pb-5">
          <h2 className="flex items-center justify-between text-2xl font-semibold">
            <div className="flex flex-col">
              <span>Connect your</span>
              <span className="text-[hsl(var(--brand))]">Wallet</span>
            </div>
            <button
              onClick={onClose}
              className="rounded-full text-muted-foreground hover:text-foreground"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </h2>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-muted-foreground mb-4">
            Choose your preferred wallet to connect to Kuru Exchange
          </p>

          {/* MetaMask */}
          <button
            onClick={handleMetaMask}
            className="w-full flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-white/10 transition-colors"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M27.2 4.8L17.6 12l1.8-4.3 7.8-2.9z" fill="#E17726"/>
                <path d="M4.8 4.8l9.5 7.3-1.7-4.4L4.8 4.8zM23.5 21.3l-2.6 4 5.5 1.5 1.6-5.4-4.5-.1zM2 21.4l1.6 5.4 5.5-1.5-2.6-4H2z" fill="#E27625"/>
                <path d="M9.8 14.2l-1.5 2.3 5.5.2-.2-5.9-3.8 3.4zM22.2 14.2l-3.9-3.5-.1 6 5.5-.2-1.5-2.3zM9.1 25.3l3.3-1.6-2.8-2.2-.5 3.8zM19.6 23.7l3.3 1.6-.5-3.8-2.8 2.2z" fill="#E27625"/>
                <path d="M22.9 25.3l-3.3-1.6.3 2.2v1l2.9-1.6zM9.1 25.3l2.9 1.6v-1l.3-2.2-3.2 1.6z" fill="#D5BFB2"/>
                <path d="M12.1 19.8l-2.7-.8 1.9-.9.8 1.7zM19.9 19.8l.8-1.7 1.9.9-2.7.8z" fill="#233447"/>
                <path d="M9.1 25.3l.6-4-3.2.1 2.6 3.9zM22.3 21.3l.6 4 2.6-3.9-3.2-.1zM23.7 16.5l-5.5.2.5 2.9.8-1.7 1.9.9 2.3-2.3zM9.4 18.8l1.9-.9.8 1.7.5-2.9-5.5-.2 2.3 2.3z" fill="#CC6228"/>
                <path d="M8.3 16.5l2.4 4.7-.1-2.4-2.3-2.3zM21.4 18.8l-.1 2.4 2.4-4.7-2.3 2.3zM12.6 16.7l-.5 2.9.6 3.1.1-3.4-.2-2.6zM19.4 16.7l-.2 2.6.2 3.4.6-3.1-.6-2.9z" fill="#E27525"/>
                <path d="M19.9 19.6l-.6 3.1.4.3 2.8-2.2.1-2.4-2.7 1.2zM9.4 18.4l.1 2.4 2.8 2.2.4-.3-.6-3.1-2.7-1.2z" fill="#F5841F"/>
                <path d="M20 27l.1-1-.3-.2h-7.6l-.2.2v1l-2.9-1.6.8.7 2.1 1.5h7.7l2.1-1.5.8-.7L20 27z" fill="#C0AC9D"/>
                <path d="M19.6 23.7l-.4-.3h-6.4l-.4.3-.3 2.2.2-.2h7.6l.3.2-.6-2.2z" fill="#161616"/>
                <path d="M27.7 12.6l.8-3.8L27.2 4.8l-7.6 5.7 2.9 2.5 4.1 1.2 1-.9-.4-.3.7-.6-.5-.4.7-.5-.5-.4zM3.5 8.8l.8 3.8-.5.4.7.5-.5.4.7.6-.4.3.9.9 4.1-1.2 2.9-2.5-7.6-5.7-1.1 3.5z" fill="#763E1A"/>
                <path d="M26.4 16.9l-4.1-1.2 1.2 1.8-1.8 3.6 2.4-.1h3.6l-1.3-4.1zM9.8 15.7l-4.1 1.2-1.3 4.1h3.6l2.4.1-1.8-3.6 1.2-1.8zM19.4 16.7l.2-4.2 1.3-3.6h-9.8l1.3 3.6.2 4.2.1 2.6v6h6.4v-6l.3-2.6z" fill="#F5841F"/>
              </svg>
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold">MetaMask</div>
              <div className="text-sm text-muted-foreground">Connect using MetaMask</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 10l3 3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Phantom */}
          <button
            onClick={handlePhantom}
            className="w-full flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-white/10 transition-colors"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#AB9FF2] to-[#6A4FFF]">
              <svg width="24" height="24" viewBox="0 0 128 128" fill="white">
                <path d="M105.5 36.9C99.2 20.7 84.6 10 64 10 34.1 10 10 34.1 10 64c0 20.6 10.7 35.2 26.9 41.5 3.4.7 4.7-.6 4.7-1.3v-4.6c-18.8 4.1-22.8-9-22.8-9-3.1-7.8-7.5-9.9-7.5-9.9-6.1-4.2.5-4.1.5-4.1 6.8.5 10.4 7 10.4 7 6 10.3 15.8 7.3 19.7 5.6.6-4.4 2.4-7.3 4.3-9-15-.2-30.8-7.5-30.8-33.4 0-7.4 2.6-13.4 7-18.1-.7-1.7-3-8.7.7-18.1 0 0 5.7-1.8 18.7 6.9 5.4-1.5 11.2-2.3 17-2.3 5.8 0 11.6.8 17 2.3 13-8.7 18.7-6.9 18.7-6.9 3.7 9.4 1.4 16.4.7 18.1 4.4 4.7 7 10.7 7 18.1 0 25.9-15.8 33.2-30.8 33.4 2.4 2.1 4.6 6.2 4.6 12.5v18.5c0 .7 1.3 2 4.7 1.3C107.3 99.2 118 84.6 118 64c0-29.9-24.1-54-54-54-20.6 0-35.2 10.7-41.5 26.9"/>
              </svg>
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold">Phantom</div>
              <div className="text-sm text-muted-foreground">Connect using Phantom</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 10l3 3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* WalletConnect */}
          <button
            onClick={handleWalletConnect}
            className="w-full flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-white/10 transition-colors"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3B99FC]">
              <svg width="24" height="20" viewBox="0 0 300 185" fill="none">
                <path d="M61.439 36.256c48.91-47.888 128.212-47.888 177.122 0l5.886 5.764a6.041 6.041 0 010 8.67l-20.136 19.716a3.179 3.179 0 01-4.428 0l-8.101-7.931c-34.122-33.408-89.444-33.408-123.566 0l-8.675 8.494a3.179 3.179 0 01-4.428 0L54.978 51.253a6.041 6.041 0 010-8.67l6.46-6.327zM280.206 77.03l17.922 17.547a6.041 6.041 0 010 8.67L211.61 187.885a6.357 6.357 0 01-8.856 0l-61.114-59.813a1.59 1.59 0 00-2.214 0L78.31 187.885a6.357 6.357 0 01-8.856 0L-17.065 103.247a6.041 6.041 0 010-8.67l17.922-17.547a6.357 6.357 0 018.856 0l61.114 59.813a1.59 1.59 0 002.214 0l61.115-59.813a6.357 6.357 0 018.856 0l61.114 59.813a1.59 1.59 0 002.214 0l61.114-59.813a6.357 6.357 0 018.856 0z" fill="white"/>
              </svg>
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold">WalletConnect</div>
              <div className="text-sm text-muted-foreground">Scan with WalletConnect</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 10l3 3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          By connecting a wallet, you agree to Kuru Exchange Terms of Service
        </div>
      </div>
    </div>
  );
}
