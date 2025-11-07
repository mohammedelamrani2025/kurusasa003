"use client";

import Link from "next/link";
import { useState } from "react";
import WalletModal from "@/components/WalletModal";
import { useAccount } from "wagmi";

export default function LiquidityPage() {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const { address, isConnected } = useAccount();

  return (
    <div className="min-h-screen w-screen overflow-auto bg-background text-foreground">
      {/* Header */}
      <header className="z-10 grid w-full grid-cols-12 items-center justify-between p-3">
        <div className="col-span-6 flex items-center gap-4 lg:col-span-4">
          {/* Logo */}
          <Link href="/" className="hidden lg:block">
            <img
              src="https://ext.same-assets.com/179707370/336390369.svg"
              alt="Kuru"
              className="h-8"
            />
          </Link>

          {/* Lite/Pro Tabs */}
          <div className="hidden lg:block">
            <div className="inline-flex items-center justify-center rounded-full border border-border bg-card p-1">
              <Link href="/">
                <button className="rounded-full border border-transparent bg-transparent px-4 py-0.5 text-sm font-medium text-foreground hover:text-[hsl(var(--brand))]">
                  Lite
                </button>
              </Link>
              <Link href="/discover">
                <button className="rounded-full border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] px-4 py-0.5 text-sm font-medium text-[hsl(var(--brand-foreground))]">
                  Pro
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Center Navigation - Pro Mode */}
        <div className="invisible hidden items-center justify-center lg:visible lg:col-span-4 lg:flex">
          <nav className="flex items-center space-x-1 text-sm">
            <Link href="/discover" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              Discover
            </Link>
            <Link href="/portfolio" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              Portfolio
            </Link>
            <Link href="/liquidity" className="cursor-pointer rounded-md px-4 py-2 text-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
              Liquidity
            </Link>
            <Link href="/launch" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              Launch
            </Link>
            <button className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              More
            </button>
          </nav>
        </div>

        {/* Connect Wallet */}
        <div className="col-span-6 flex items-center justify-end lg:col-span-4">
          {isConnected ? (
            <div className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))]">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </div>
          ) : (
            <button
              onClick={() => setShowWalletModal(true)}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-white/10"
            >
              Connect wallet
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">Liquidity</h1>

        <div className="rounded-3xl bg-card p-8 text-center shadow-sm">
          <div className="mx-auto max-w-md space-y-4">
            <div className="text-6xl">💧</div>
            <h2 className="text-2xl font-semibold">Liquidity Pools</h2>
            <p className="text-muted-foreground">
              Provide liquidity to trading pairs and earn fees from trades.
            </p>
            <button className="rounded-full bg-[hsl(var(--brand))] px-6 py-3 text-sm font-medium text-[hsl(var(--brand-foreground))] hover:bg-[hsl(var(--brand))]/70">
              Coming Soon
            </button>
          </div>
        </div>
      </main>

      {/* Wallet Modal */}
      <WalletModal isOpen={showWalletModal} onClose={() => setShowWalletModal(false)} />
    </div>
  );
}
