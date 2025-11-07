"use client";

import Link from "next/link";
import { useState } from "react";
import TradingViewChart from "@/components/TradingViewChart";
import CircularGauge from "@/components/CircularGauge";
import { Copy, Star, Share2, Check } from "lucide-react";

export default function TokenPage() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<"5m" | "1h" | "6h" | "24h">("1h");
  const [copied, setCopied] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy");
  const [limitPrice, setLimitPrice] = useState("");
  const [payAmount, setPayAmount] = useState("");
  const [receiveAmount, setReceiveAmount] = useState("");
  const [activeTab, setActiveTab] = useState<"trades" | "holders" | "balances" | "open-orders" | "unclaimed">("trades");

  // Example token address - replace with actual token
  const tokenAddress = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"; // WETH

  // Token data (would come from API in production)
  const tokenData = {
    name: "Baby Trump",
    symbol: "BABYTRUMP",
    address: "0x0000...0000",
    verified: true,
    price: 3.8509,
    priceChange24h: -0.12,
    marketCap: 385000000000,
    liquidity: 0,
    age: "261d",
    fdv: 385000000000,
    circSupply: 99.9,
    totalSupply: 99.9,
    volumeMetrics: {
      "5m": {
        change: 0.47,
        volume: 724.68,
        traders: 79,
        buys: 8,
        sells: 71,
        buyers: 8,
        sellers: 70,
        txns: 79,
        netVolume: 663.93,
        netVolPercentage: 98
      },
      "1h": {
        change: -0.51,
        volume: 2845.32,
        traders: 234,
        buys: 56,
        sells: 178,
        buyers: 54,
        sellers: 180,
        txns: 234,
        netVolume: 2156.45,
        netVolPercentage: 76
      },
      "6h": {
        change: 0.11,
        volume: 12456.89,
        traders: 892,
        buys: 423,
        sells: 469,
        buyers: 401,
        sellers: 491,
        txns: 892,
        netVolume: 8934.23,
        netVolPercentage: 72
      },
      "24h": {
        change: 0.05,
        volume: 45678.23,
        traders: 2341,
        buys: 1145,
        sells: 1196,
        buyers: 1089,
        sellers: 1252,
        txns: 2341,
        netVolume: 31245.67,
        netVolPercentage: 68
      },
    },
    netVolume: 663.93,
    netVolPercentage: 98,
    netSellers: 70,
    netSellersPercentage: 90,
  };

  // Mock trades data
  const tradesData = [
    { time: "4s", type: "Sell", price: "$3.84984", amount: "0.0434", usdValue: "$2.48", trader: "0x0ffE...dd4e" },
    { time: "7s", type: "Buy", price: "$3.85135", amount: "0.0365", usdValue: "$2.13", trader: "0xfe0f...33ea" },
    { time: "10s", type: "Buy", price: "$3.87385", amount: "534.09", usdValue: "$2.06K", trader: "0x8e04...1bb0" },
    { time: "23s", type: "Sell", price: "$3.87805", amount: "0.4339", usdValue: "$1.68", trader: "0xec28...7dd7" },
    { time: "33s", type: "Sell", price: "$3.85064", amount: "935.63", usdValue: "$2.07K", trader: "0xa041...1d20" },
    { time: "40s", type: "Sell", price: "$3.88254", amount: "0.0781", usdValue: "$0.68", trader: "0xdb63...3da7" },
    { time: "51s", type: "Sell", price: "$3.85378", amount: "1.61", usdValue: "$5.73", trader: "0x79a4...f75b" },
    { time: "63s", type: "Buy", price: "$3.85315", amount: "0.00246", usdValue: "$0.38", trader: "0x42d07...f7a8" },
  ];

  const copyAddress = () => {
    navigator.clipboard.writeText(tokenAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatNumber = (num: number, decimals: number = 2) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(decimals)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(decimals)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(decimals)}K`;
    return `$${num.toFixed(decimals)}`;
  };

  const formatSupply = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="min-h-screen w-screen overflow-auto bg-background text-foreground">
      {/* Header */}
      <header className="z-10 grid w-full grid-cols-12 items-center justify-between p-3 border-b border-border/50">
        <div className="col-span-6 flex items-center gap-4 lg:col-span-4">
          <Link href="/" className="hidden lg:block">
            <img
              src="https://ext.same-assets.com/179707370/336390369.svg"
              alt="Kuru"
              className="h-8"
            />
          </Link>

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

        <div className="invisible hidden items-center justify-center lg:visible lg:col-span-4 lg:flex">
          <nav className="flex items-center space-x-1 text-sm">
            <Link href="/discover" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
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

        <div className="col-span-6 flex items-center justify-end lg:col-span-4">
          <button
            onClick={() => setShowWelcome(true)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-white/10"
          >
            Connect wallet
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1920px] px-4 py-6">
        {/* Token Header - Full Width Top */}
        <div className="mb-6 rounded-3xl bg-card p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://ext.same-assets.com/179707370/3570310983.png"
                alt="Token"
                className="h-16 w-16 rounded-full border border-white/10"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold">{tokenData.symbol}</h1>
                  {tokenData.verified && (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{tokenData.address}</span>
                  <button
                    onClick={copyAddress}
                    className="hover:text-foreground transition-colors"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Price Display */}
              <div className="text-right">
                <div className="text-3xl font-bold">
                  ${tokenData.price.toFixed(5)}
                </div>
                <div
                  className={`mt-1 text-lg font-medium ${
                    tokenData.priceChange24h >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {tokenData.priceChange24h >= 0 ? "+" : ""}
                  {tokenData.priceChange24h.toFixed(2)}%
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="rounded-full p-2 hover:bg-white/10 transition-colors"
                >
                  <Star
                    className={`h-5 w-5 ${
                      isFavorited ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }`}
                  />
                </button>
                <button className="rounded-full p-2 hover:bg-white/10 transition-colors">
                  <Share2 className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Key Metrics Grid - Horizontal */}
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-6">
            <div className="rounded-2xl bg-background p-4">
              <div className="text-sm text-muted-foreground">Market cap</div>
              <div className="mt-2 text-lg font-bold">
                {formatNumber(tokenData.marketCap)}
              </div>
            </div>

            <div className="rounded-2xl bg-background p-4">
              <div className="text-sm text-muted-foreground">Liquidity</div>
              <div className="mt-2 text-lg font-bold">
                {tokenData.liquidity === 0 ? "$0" : formatNumber(tokenData.liquidity)}
              </div>
            </div>

            <div className="rounded-2xl bg-background p-4">
              <div className="text-sm text-muted-foreground">Age</div>
              <div className="mt-2 text-lg font-bold">{tokenData.age}</div>
            </div>

            <div className="rounded-2xl bg-background p-4">
              <div className="text-sm text-muted-foreground">FDV</div>
              <div className="mt-2 text-lg font-bold">
                {formatNumber(tokenData.fdv)}
              </div>
            </div>

            <div className="rounded-2xl bg-background p-4">
              <div className="text-sm text-muted-foreground">Circ. supply</div>
              <div className="mt-2 text-lg font-bold">
                {formatSupply(tokenData.circSupply)}
              </div>
            </div>

            <div className="rounded-2xl bg-background p-4">
              <div className="text-sm text-muted-foreground">Total supply</div>
              <div className="mt-2 text-lg font-bold">
                {formatSupply(tokenData.totalSupply)}
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: LEFT SIDEBAR (Stats) + CENTER (Chart) + RIGHT SIDEBAR (Trade Panel) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT SIDEBAR: Stats Panel */}
          <div className="lg:col-span-2">
            {/* Time Period Stats */}
            <div className="mb-4 space-y-2">
              {Object.entries(tokenData.volumeMetrics).map(([period, data]) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period as "5m" | "1h" | "6h" | "24h")}
                  className={`w-full rounded-2xl p-3 text-center shadow-sm transition-all ${
                    selectedPeriod === period
                      ? "bg-[hsl(var(--brand))] ring-2 ring-[hsl(var(--brand))]/50"
                      : "bg-card hover:bg-white/5"
                  }`}
                >
                  <div className="text-xs text-muted-foreground">{period}</div>
                  <div
                    className={`mt-1 text-lg font-bold ${
                      data.change >= 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {data.change >= 0 ? "+" : ""}
                    {data.change.toFixed(2)}%
                  </div>
                </button>
              ))}
            </div>

            {/* Detailed Metrics for Selected Period */}
            <div className="space-y-3">
              {/* Volume */}
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-xs text-muted-foreground mb-2">{selectedPeriod} Vol</div>
                <div className="text-xl font-bold">
                  ${tokenData.volumeMetrics[selectedPeriod].volume.toFixed(2)}
                </div>
              </div>

              {/* Net Volume with Gauge */}
              <div className="rounded-2xl bg-card p-4 flex flex-col items-center shadow-sm">
                <div className="text-xs text-muted-foreground mb-2">Net Vol.</div>
                <div className="my-2">
                  <CircularGauge percentage={tokenData.volumeMetrics[selectedPeriod].netVolPercentage} />
                </div>
                <div className="text-sm font-bold text-red-400">
                  ${tokenData.volumeMetrics[selectedPeriod].netVolume.toFixed(2)}
                </div>
              </div>

              {/* Traders */}
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-xs text-muted-foreground mb-2">{selectedPeriod} Traders</div>
                <div className="text-xl font-bold">
                  {tokenData.volumeMetrics[selectedPeriod].traders}
                </div>
              </div>

              {/* Transactions */}
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-xs text-muted-foreground mb-2">{selectedPeriod} Txns</div>
                <div className="text-xl font-bold">
                  {tokenData.volumeMetrics[selectedPeriod].txns}
                </div>
              </div>

              {/* Buys vs Sells */}
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-xs text-muted-foreground mb-3">Buys vs Sells</div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-green-400">Buys</span>
                  <span className="text-sm font-bold text-green-400">
                    {tokenData.volumeMetrics[selectedPeriod].buys}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-red-400">Sells</span>
                  <span className="text-sm font-bold text-red-400">
                    {tokenData.volumeMetrics[selectedPeriod].sells}
                  </span>
                </div>
              </div>

              {/* Buyers */}
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-xs text-muted-foreground mb-2">Buyers</div>
                <div className="text-xl font-bold text-green-400">
                  {tokenData.volumeMetrics[selectedPeriod].buyers}
                </div>
              </div>

              {/* Net Sellers with Gauge */}
              <div className="rounded-2xl bg-card p-4 flex flex-col items-center shadow-sm">
                <div className="text-xs text-muted-foreground mb-2">Net Sellers</div>
                <div className="my-2">
                  <CircularGauge percentage={tokenData.netSellersPercentage} />
                </div>
                <div className="text-sm font-bold text-red-400">
                  {tokenData.volumeMetrics[selectedPeriod].sellers}
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: Chart Section */}
          <div className="lg:col-span-6">
            {/* Chart Card */}
            <div className="overflow-hidden rounded-3xl bg-card shadow-sm h-full">
              <div className="border-b border-border/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-lg font-semibold">
                    Price Chart
                    <span className="ml-2 text-xs text-muted-foreground">
                      Powered by TradingView & Bitquery
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {[
                      { label: "1M", value: "1m" as const },
                      { label: "5M", value: "5m" as const },
                      { label: "15M", value: "15m" as const },
                      { label: "1H", value: "1h" as const },
                      { label: "4H", value: "4h" as const },
                      { label: "1D", value: "1d" as const },
                    ].map((period) => (
                      <button
                        key={period.value}
                        onClick={() => setSelectedPeriod(period.value)}
                        className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                          selectedPeriod === period.value
                            ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                            : "border border-transparent text-muted-foreground hover:text-[hsl(var(--brand))]"
                        }`}
                      >
                        {period.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* TradingView Chart */}
              <div className="p-6">
                <TradingViewChart
                  tokenAddress={tokenAddress}
                  timeframe={selectedPeriod}
                  theme="dark"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR: Trade Section */}
          <div className="lg:col-span-4">
            <div className="sticky top-6 rounded-3xl bg-card p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold">Trade</h2>

              {/* Buy/Sell Tabs */}
              <div className="mb-4 flex gap-2 rounded-full border border-border bg-background p-1">
                <button
                  onClick={() => setTradeType("buy")}
                  className={`flex-1 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    tradeType === "buy"
                      ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                      : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setTradeType("sell")}
                  className={`flex-1 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    tradeType === "sell"
                      ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                      : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
                  }`}
                >
                  Sell
                </button>
              </div>

              {/* Market/Limit Tabs */}
              <div className="mb-6 flex gap-2 rounded-full border border-border bg-background p-1">
                <button
                  onClick={() => setOrderType("market")}
                  className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    orderType === "market"
                      ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                      : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
                  }`}
                >
                  Market
                </button>
                <button
                  onClick={() => setOrderType("limit")}
                  className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    orderType === "limit"
                      ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                      : "border border-transparent bg-transparent text-foreground hover:text-[hsl(var(--brand))]"
                  }`}
                >
                  Limit
                </button>
              </div>

              {/* Limit Price (only shown for limit orders) */}
              {orderType === "limit" && (
                <div className="mb-4 rounded-2xl bg-background p-4">
                  <div className="mb-2 text-sm text-muted-foreground">Limit Price</div>
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      placeholder="0.00"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      className="w-full border-none bg-transparent text-2xl font-medium outline-none placeholder:text-muted-foreground focus:outline-none"
                    />
                    <div className="ml-2 flex items-center gap-1 text-sm font-medium text-muted-foreground">
                      USDC
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Current: ${tokenData.price.toFixed(5)}
                  </div>
                </div>
              )}

              {/* You Pay */}
              <div className="mb-4 rounded-2xl bg-background p-4">
                <div className="mb-2 text-sm text-muted-foreground">You pay</div>
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    placeholder="0.00"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full border-none bg-transparent text-2xl font-medium outline-none placeholder:text-muted-foreground focus:outline-none"
                  />
                  <button className="ml-2 flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium hover:bg-white/10">
                    <img
                      src="https://ext.same-assets.com/179707370/3449302612.png"
                      alt="USDC"
                      className="h-5 w-5 rounded-full"
                    />
                    <span>USDC</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">$0.00</div>
              </div>

              {/* Swap Icon */}
              <div className="my-4 flex justify-center">
                <div className="rounded-full bg-background p-2 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                    <path d="M5 8l5 5 5-5M5 12l5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* You Receive */}
              <div className="mb-6 rounded-2xl bg-background p-4">
                <div className="mb-2 text-sm text-muted-foreground">You receive {orderType === "limit" && "(estimated)"}</div>
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    placeholder="0.00"
                    value={receiveAmount}
                    onChange={(e) => setReceiveAmount(e.target.value)}
                    disabled={orderType === "market"}
                    className="w-full border-none bg-transparent text-2xl font-medium outline-none placeholder:text-muted-foreground disabled:opacity-100 focus:outline-none"
                  />
                  <button className="ml-2 flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium">
                    <img
                      src="https://ext.same-assets.com/179707370/3570310983.png"
                      alt="Token"
                      className="h-5 w-5 rounded-full"
                    />
                    <span>BABYTRUMP</span>
                  </button>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">$0.00</div>
              </div>

              {/* Price Info */}
              <div className="mb-6 space-y-2 rounded-2xl bg-background/50 p-4 text-sm">
                {orderType === "market" ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rate</span>
                      <span className="font-medium">1 USDC = 4,273 BABYTRUMP</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Slippage</span>
                      <span className="font-medium">0.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fee</span>
                      <span className="font-medium">~$0.50</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Limit Price</span>
                      <span className="font-medium">{limitPrice || "0.00"} USDC</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Price</span>
                      <span className="font-medium">${tokenData.price.toFixed(5)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order Type</span>
                      <span className="font-medium capitalize">{tradeType} Limit</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fee</span>
                      <span className="font-medium">~$0.50</span>
                    </div>
                  </>
                )}
              </div>

              {/* Connect Wallet / Place Order Button */}
              <button
                onClick={() => setShowWelcome(true)}
                className="h-12 w-full rounded-full bg-[hsl(var(--brand))] text-base font-semibold text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70"
              >
                {orderType === "limit"
                  ? `Place Limit ${tradeType === "buy" ? "Buy" : "Sell"}`
                  : "Connect wallet"}
              </button>

              {/* Quick Actions */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  25%
                </button>
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  50%
                </button>
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  75%
                </button>
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  MAX
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Tabs and Trades Table */}
        <div className="mt-6">
          {/* Tabs */}
          <div className="mb-4 flex items-center gap-1 border-b border-border/50">
            <button
              onClick={() => setActiveTab("trades")}
              className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "trades"
                  ? "border-[hsl(var(--brand))] text-[hsl(var(--brand))]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Trades
            </button>
            <button
              onClick={() => setActiveTab("holders")}
              className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "holders"
                  ? "border-[hsl(var(--brand))] text-[hsl(var(--brand))]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Holders
            </button>
            <button
              onClick={() => setActiveTab("balances")}
              className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "balances"
                  ? "border-[hsl(var(--brand))] text-[hsl(var(--brand))]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Balances
            </button>
            <button
              onClick={() => setActiveTab("open-orders")}
              className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "open-orders"
                  ? "border-[hsl(var(--brand))] text-[hsl(var(--brand))]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Open orders
            </button>
            <button
              onClick={() => setActiveTab("unclaimed")}
              className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "unclaimed"
                  ? "border-[hsl(var(--brand))] text-[hsl(var(--brand))]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Unclaimed assets
            </button>
          </div>

          {/* Trades Table */}
          {activeTab === "trades" && (
            <div className="overflow-hidden rounded-3xl bg-card shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                        Age / Time
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                        Type
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                        Price
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                        Amount
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                        USD Value
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                        Traders
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradesData.map((trade, index) => (
                      <tr key={index} className="border-b border-border/50 hover:bg-white/5">
                        <td className="px-6 py-4 text-sm">{trade.time}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                              trade.type === "Buy"
                                ? "bg-green-500/10 text-green-400"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {trade.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium">{trade.price}</td>
                        <td className="px-6 py-4 text-sm">{trade.amount}</td>
                        <td className="px-6 py-4 text-sm font-medium">{trade.usdValue}</td>
                        <td className="px-6 py-4 text-sm font-mono text-muted-foreground">
                          {trade.trader}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {activeTab !== "trades" && (
            <div className="rounded-3xl bg-card p-12 text-center shadow-sm">
              <div className="text-lg text-muted-foreground">
                {activeTab === "holders" && "Holders data will be displayed here"}
                {activeTab === "balances" && "Balances data will be displayed here"}
                {activeTab === "open-orders" && "Open orders will be displayed here"}
                {activeTab === "unclaimed" && "Unclaimed assets will be displayed here"}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Welcome Modal */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="mx-auto grid w-full max-w-[30rem] rounded-2xl bg-card p-6 shadow-lg">
            <div className="-mx-6 mb-5 flex flex-col space-y-1.5 border-b border-dashed border-border px-6 pb-5">
              <h2 className="flex items-center justify-between text-3xl font-semibold">
                <div className="flex flex-col">
                  <span>Welcome to</span>
                  <span className="text-[hsl(var(--brand))]">Kuru Exchange</span>
                </div>
                <button onClick={() => setShowWelcome(false)} className="rounded-full text-muted-foreground hover:text-foreground">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </h2>
            </div>
            <div className="space-y-8">
              <div>We're excited that you've decided to make Kuru Exchange your home for trading.</div>
              <div>In the next few steps, you'll be creating a trading specific wallet, supported by Privy.io.</div>
              <div>We want you to have the most optimal trading experience; we hope you feel the same.</div>
              <div className="flex flex-col gap-4">
                <button className="h-9 w-full rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70">
                  Create Wallet
                </button>
                <button
                  onClick={() => setShowWelcome(false)}
                  className="h-9 w-full rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70"
                >
                  I'll look around first
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
