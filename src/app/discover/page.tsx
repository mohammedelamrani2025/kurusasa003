"use client";

import Link from "next/link";
import { useState } from "react";
import WalletModal from "@/components/WalletModal";
import { useAccount } from "wagmi";

// Sample token data
const tokens = [
  { name: "BRETT", symbol: "BRETT", price: "$0.183", change24h: "+45.23%", volume: "$28.4M", mcap: "$1.83B", image: "https://ext.same-assets.com/179707370/2588589535.png" },
  { name: "PEPE", symbol: "PEPE", price: "$0.000014", change24h: "+32.18%", volume: "$1.2B", mcap: "$5.89B", image: "https://ext.same-assets.com/179707370/167587107.png" },
  { name: "WIF", symbol: "WIF", price: "$2.45", change24h: "+28.93%", volume: "$524M", mcap: "$2.45B", image: "https://ext.same-assets.com/179707370/3608162163.png" },
  { name: "BONK", symbol: "BONK", price: "$0.000028", change24h: "+24.51%", volume: "$385M", mcap: "$2.1B", image: "https://ext.same-assets.com/179707370/753010999.png" },
  { name: "FLOKI", symbol: "FLOKI", price: "$0.000154", change24h: "+21.76%", volume: "$298M", mcap: "$1.47B", image: "https://ext.same-assets.com/179707370/2690356658.png" },
];

export default function DiscoverPage() {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState("5m");
  const [selectedType, setSelectedType] = useState("trending");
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
            <Link href="/discover" className="cursor-pointer rounded-md px-4 py-2 text-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
              Discover
            </Link>
            <Link href="/portfolio" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              Portfolio
            </Link>
            <Link href="/liquidity" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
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
        <h1 className="mb-6 text-3xl font-bold">Discover Tokens</h1>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
          {/* Left Filter Icons */}
          <div className="flex items-center gap-2">
            {/* Menu/Filter Button */}
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:bg-white/5 transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Settings/Sliders Button */}
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:bg-white/5 transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                <path d="M3 4h4M3 10h7M3 16h4M13 4h4M16 10h1M13 16h4M7 2v4M10 8v4M7 14v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Quick Buy Button */}
            <button className="flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 hover:bg-white/5 transition-colors">
              <span className="text-sm font-medium">Quick buy</span>
            </button>

            {/* Min Value Display */}
            <div className="flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4">
              <span className="text-sm font-medium">0.01</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[hsl(var(--brand))]">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 4v8M4 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Token Type Tabs */}
          <div className="flex gap-2 rounded-full border border-border bg-card p-1">
            <button
              onClick={() => setSelectedType("trending")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedType === "trending"
                  ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                  : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
              }`}
            >
              Trending
            </button>
            <button
              onClick={() => setSelectedType("gainers")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedType === "gainers"
                  ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                  : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
              }`}
            >
              Top Gainers
            </button>
            <button
              onClick={() => setSelectedType("new")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedType === "new"
                  ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                  : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
              }`}
            >
              New Listings
            </button>
          </div>

          {/* Time Interval Tabs */}
          <div className="flex gap-2 rounded-full border border-border bg-card p-1">
            {["5m", "1h", "6h", "24h"].map((interval) => (
              <button
                key={interval}
                onClick={() => setSelectedInterval(interval)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  selectedInterval === interval
                    ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                    : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
                }`}
              >
                {interval}
              </button>
            ))}
          </div>
        </div>

        {/* Token Table */}
        <div className="overflow-hidden rounded-3xl bg-card shadow-sm">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left text-sm text-muted-foreground">
                <th className="p-4">#</th>
                <th className="p-4">Token</th>
                <th className="p-4">Price</th>
                <th className="p-4">24h Change</th>
                <th className="p-4">Volume 24h</th>
                <th className="p-4">Market Cap</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token, index) => (
                <tr key={index} className="border-b border-border/50 transition-colors hover:bg-white/5">
                  <td className="p-4 text-muted-foreground">{index + 1}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={token.image} alt={token.name} className="h-8 w-8 rounded-full" />
                      <div>
                        <div className="font-medium">{token.name}</div>
                        <div className="text-sm text-muted-foreground">{token.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-medium">{token.price}</td>
                  <td className="p-4">
                    <span className="text-green-400">{token.change24h}</span>
                  </td>
                  <td className="p-4 text-muted-foreground">{token.volume}</td>
                  <td className="p-4 text-muted-foreground">{token.mcap}</td>
                  <td className="p-4">
                    <Link href="/token/0x0000000000000000000000000000000000000000">
                      <button className="rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] hover:bg-[hsl(var(--brand))]/70">
                        Trade
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Wallet Modal */}
      <WalletModal isOpen={showWalletModal} onClose={() => setShowWalletModal(false)} />
    </div>
  );
}
