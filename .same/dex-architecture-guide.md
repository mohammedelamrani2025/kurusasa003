# Professional DEX Trading Interface - Complete Architecture Guide

**Author:** Senior Blockchain Developer & DEX Engineer
**Project:** Building a Production-Ready Decentralized Exchange
**Target:** Kuru.io-style Trading Platform

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Frontend Structure](#2-frontend-structure)
3. [Blockchain Integration](#3-blockchain-integration)
4. [Limit Order System](#4-limit-order-system)
5. [Orderbook Implementation](#5-orderbook-implementation)
6. [Real-Time Data Feeds](#6-real-time-data-feeds)
7. [Smart Contract Architecture](#7-smart-contract-architecture)
8. [Security Best Practices](#8-security-best-practices)
9. [Code Examples](#9-code-examples)
10. [Deployment Checklist](#10-deployment-checklist)

---

## 1. Architecture Overview

### 1.1 System Components

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend Layer                          │
│  Next.js + TypeScript + React + TailwindCSS + shadcn/ui   │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────┴─────────────────────────────────────────┐
│              Web3 Integration Layer                         │
│    wagmi + viem + Ethers.js + WalletConnect                │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────┴─────────────────────────────────────────┐
│              Blockchain Layer                               │
│   Smart Contracts (Solidity) + EVM-Compatible Chain        │
│   - DEX Router Contract                                     │
│   - Limit Order Book Contract                               │
│   - Liquidity Pool Contracts                                │
│   - Token Contracts (ERC20)                                 │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────┴─────────────────────────────────────────┐
│              Data Layer                                      │
│   TheGraph (Indexing) + BitQuery (Analytics)               │
│   WebSocket (Real-time) + IPFS (Metadata)                  │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Technology Stack

**Frontend:**
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- UI Library: React 18
- Styling: TailwindCSS + shadcn/ui
- Charts: TradingView Lightweight Charts
- State: Zustand / Jotai for global state

**Blockchain:**
- Web3 Library: wagmi v2 + viem
- Wallet: MetaMask SDK, WalletConnect, Coinbase Wallet
- Chain: Ethereum, BSC, Polygon, or custom L2
- Contract Language: Solidity 0.8.20+

**Data & APIs:**
- Price Data: BitQuery, CoinGecko, 1inch
- Indexing: TheGraph Protocol
- WebSocket: Alchemy, Infura, QuickNode
- IPFS: Pinata, NFT.storage

---

## 2. Frontend Structure

### 2.1 Page Layout Architecture

```tsx
// Layout Structure (Token Trading Page)
<PageLayout>
  ├── <Header>
  │   ├── Logo
  │   ├── Navigation (Swap, Liquidity, Pro, More)
  │   └── WalletConnect Button
  │
  ├── <TokenInfoSection> (Full Width)
  │   ├── Token Icon + Symbol + Verified Badge
  │   ├── Price + 24h Change
  │   ├── Address + Copy Button
  │   ├── Star/Share Actions
  │   └── Key Metrics Grid (Market Cap, Liquidity, FDV, Supply)
  │
  ├── <MainContentGrid>
  │   │
  │   ├── <ChartSection> (8/12 cols)
  │   │   ├── Time Period Stats (5m, 1h, 6h, 24h)
  │   │   ├── Chart Controls (timeframe buttons)
  │   │   ├── TradingView Chart (MAIN COMPONENT)
  │   │   ├── Volume Metrics (5m Vol, Net Vol, Traders)
  │   │   └── Orderbook Display (optional)
  │   │
  │   └── <TradingPanel> (4/12 cols - sticky)
  │       ├── Buy/Sell Tabs
  │       ├── Market/Limit Tabs
  │       ├── Limit Price Input (conditional)
  │       ├── You Pay Input
  │       ├── Swap Icon
  │       ├── You Receive Input
  │       ├── Price Info (Rate, Slippage, Fee)
  │       ├── Trade Button
  │       └── Quick Amount Buttons (25%, 50%, 75%, MAX)
  │
  └── <Footer>
```

### 2.2 Component Hierarchy

```
/src
├── /app
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home/Swap page
│   ├── /token/[address]/page.tsx  # Token detail page ⭐
│   ├── /discover/page.tsx         # Token discovery
│   └── /liquidity/page.tsx        # Liquidity pools
│
├── /components
│   ├── /ui                        # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── tabs.tsx
│   │   └── dialog.tsx
│   │
│   ├── /trading
│   │   ├── TradingChart.tsx       # Chart component ⭐
│   │   ├── TradingPanel.tsx       # Buy/Sell panel ⭐
│   │   ├── OrderBook.tsx          # Orderbook display ⭐
│   │   ├── LimitOrderForm.tsx     # Limit order UI
│   │   └── PriceInfo.tsx          # Rate/slippage display
│   │
│   ├── /wallet
│   │   ├── WalletConnect.tsx      # Wallet connection
│   │   ├── WalletModal.tsx        # Wallet selection
│   │   └── WalletProvider.tsx     # Context provider
│   │
│   └── /shared
│       ├── TokenSelector.tsx      # Token picker
│       ├── CircularGauge.tsx      # Volume gauge
│       └── Header.tsx             # Navigation
│
├── /hooks
│   ├── useTokenPrice.ts           # Price fetching ⭐
│   ├── useTrade.ts                # Trade execution ⭐
│   ├── useLimitOrder.ts           # Limit order logic ⭐
│   ├── useOrderBook.ts            # Orderbook data ⭐
│   ├── useWallet.ts               # Wallet connection
│   └── useContract.ts             # Contract interaction
│
├── /contracts
│   ├── /abi                       # Contract ABIs
│   │   ├── DEXRouter.json
│   │   ├── OrderBook.json
│   │   └── ERC20.json
│   │
│   └── /addresses
│       └── mainnet.ts             # Contract addresses
│
├── /lib
│   ├── wagmi.ts                   # wagmi config
│   ├── viem.ts                    # viem client
│   ├── bitquery.ts                # GraphQL queries
│   └── utils.ts                   # Helpers
│
└── /types
    ├── token.ts                   # Token types
    ├── order.ts                   # Order types
    └── trade.ts                   # Trade types
```

### 2.3 Responsive Design Strategy

```css
/* Breakpoints */
- Mobile: 0-640px    (1 column layout)
- Tablet: 641-1024px (Chart + Trade panel stack)
- Desktop: 1025px+   (Full 12-column grid)

/* Key Principles */
1. Chart always takes priority (largest viewport)
2. Trade panel sticky on desktop, scrollable on mobile
3. Token info collapses to 3 columns on mobile
4. Orderbook hides on mobile, shows on desktop
```

---

## 3. Blockchain Integration

### 3.1 Web3 Setup (wagmi + viem)

```typescript
// lib/wagmi.ts
import { createConfig, http } from 'wagmi'
import { mainnet, bsc, polygon } from 'wagmi/chains'
import { injected, walletConnect, coinbaseWallet } from 'wagmi/connectors'

export const config = createConfig({
  chains: [mainnet, bsc, polygon],
  connectors: [
    injected(),
    walletConnect({ projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID! }),
    coinbaseWallet({ appName: 'YourDEX' })
  ],
  transports: {
    [mainnet.id]: http(process.env.NEXT_PUBLIC_ALCHEMY_RPC),
    [bsc.id]: http('https://bsc-dataseed1.binance.org'),
    [polygon.id]: http('https://polygon-rpc.com')
  }
})
```

### 3.2 Contract Interaction Hook

```typescript
// hooks/useContract.ts
import { useReadContract, useWriteContract } from 'wagmi'
import { parseUnits, formatUnits } from 'viem'

export function useTokenContract(tokenAddress: `0x${string}`) {
  // Read token balance
  const { data: balance } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [userAddress]
  })

  // Approve token spending
  const { writeContract: approve } = useWriteContract()

  const approveToken = async (spender: `0x${string}`, amount: bigint) => {
    return approve({
      address: tokenAddress,
      abi: ERC20_ABI,
      functionName: 'approve',
      args: [spender, amount]
    })
  }

  return { balance, approveToken }
}
```

### 3.3 Trade Execution Flow

```typescript
// hooks/useTrade.ts
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseUnits } from 'viem'

export function useTrade() {
  const { writeContract, data: hash } = useWriteContract()
  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash })

  const executeTrade = async (
    tokenIn: string,
    tokenOut: string,
    amountIn: string,
    minAmountOut: string
  ) => {
    // Step 1: Approve token
    await approveToken(ROUTER_ADDRESS, parseUnits(amountIn, 18))

    // Step 2: Execute swap
    return writeContract({
      address: ROUTER_ADDRESS,
      abi: ROUTER_ABI,
      functionName: 'swapExactTokensForTokens',
      args: [
        parseUnits(amountIn, 18),
        parseUnits(minAmountOut, 18),
        [tokenIn, tokenOut],
        userAddress,
        Math.floor(Date.now() / 1000) + 60 * 20 // 20 min deadline
      ]
    })
  }

  return { executeTrade, isLoading, isSuccess }
}
```

---

## 4. Limit Order System

### 4.1 Limit Order Architecture

**Two Approaches:**

**A. Off-Chain Orderbook (Faster, cheaper)**
- Orders stored in centralized database
- Matching happens off-chain
- Settlement on-chain via batch transactions
- Example: 0x Protocol, 1inch Limit Orders

**B. On-Chain Orderbook (Trustless)**
- Orders stored in smart contract
- Matching happens on-chain
- Higher gas costs
- Example: dYdX, Serum

**Recommended: Hybrid Approach**
- Store orders off-chain (database)
- Submit signed messages (EIP-712)
- Execute matched orders on-chain
- Use keeper bots for automation

### 4.2 Limit Order Data Structure

```typescript
// types/order.ts
export interface LimitOrder {
  id: string                    // Unique order ID
  maker: `0x${string}`          // Order creator
  tokenIn: `0x${string}`        // Token to sell
  tokenOut: `0x${string}`       // Token to buy
  amountIn: bigint              // Amount to sell
  amountOut: bigint             // Minimum to receive
  limitPrice: number            // Price per token
  orderType: 'BUY' | 'SELL'     // Order side
  status: 'OPEN' | 'FILLED' | 'CANCELLED'
  expiresAt: number             // Unix timestamp
  createdAt: number
  signature: `0x${string}`      // EIP-712 signature
  nonce: number                 // Prevent replay attacks
}
```

### 4.3 EIP-712 Signed Orders

```typescript
// lib/signOrder.ts
import { signTypedData } from 'viem'

const DOMAIN = {
  name: 'YourDEX',
  version: '1',
  chainId: 1,
  verifyingContract: ORDERBOOK_CONTRACT
}

const TYPES = {
  LimitOrder: [
    { name: 'maker', type: 'address' },
    { name: 'tokenIn', type: 'address' },
    { name: 'tokenOut', type: 'address' },
    { name: 'amountIn', type: 'uint256' },
    { name: 'amountOut', type: 'uint256' },
    { name: 'limitPrice', type: 'uint256' },
    { name: 'expiresAt', type: 'uint256' },
    { name: 'nonce', type: 'uint256' }
  ]
}

export async function signLimitOrder(order: LimitOrder) {
  return signTypedData({
    domain: DOMAIN,
    types: TYPES,
    primaryType: 'LimitOrder',
    message: order
  })
}
```

### 4.4 Limit Order UI Component

```typescript
// components/trading/LimitOrderForm.tsx
export function LimitOrderForm() {
  const [limitPrice, setLimitPrice] = useState('')
  const [amount, setAmount] = useState('')
  const { createLimitOrder, isLoading } = useLimitOrder()

  const handleSubmit = async () => {
    const order: LimitOrder = {
      tokenIn: selectedTokenIn,
      tokenOut: selectedTokenOut,
      amountIn: parseUnits(amount, 18),
      limitPrice: parseFloat(limitPrice),
      orderType: tradeType,
      expiresAt: Date.now() + 86400000, // 24 hours
      // ... other fields
    }

    const signature = await signLimitOrder(order)
    await createLimitOrder({ ...order, signature })
  }

  return (
    <div className="space-y-4">
      <Input
        label="Limit Price"
        value={limitPrice}
        onChange={setLimitPrice}
        placeholder="0.00"
      />
      <Input
        label="Amount"
        value={amount}
        onChange={setAmount}
        placeholder="0.00"
      />
      <Button onClick={handleSubmit} loading={isLoading}>
        Place {tradeType} Order
      </Button>
    </div>
  )
}
```

---

## 5. Orderbook Implementation

### 5.1 Orderbook Data Structure

```typescript
// types/orderbook.ts
export interface OrderbookLevel {
  price: number
  amount: number
  total: number
  orders: number  // Count of orders at this price
}

export interface Orderbook {
  bids: OrderbookLevel[]  // Buy orders (descending price)
  asks: OrderbookLevel[]  // Sell orders (ascending price)
  spread: number          // Ask - Bid
  midPrice: number        // (Best ask + Best bid) / 2
  lastUpdate: number
}
```

### 5.2 Orderbook Hook

```typescript
// hooks/useOrderBook.ts
import { useQuery } from '@tanstack/react-query'

export function useOrderBook(
  tokenPair: string,
  depth: number = 20
) {
  return useQuery({
    queryKey: ['orderbook', tokenPair],
    queryFn: async () => {
      const response = await fetch(`/api/orderbook/${tokenPair}`)
      return response.json() as Orderbook
    },
    refetchInterval: 1000, // Update every second
  })
}
```

### 5.3 Orderbook Display Component

```typescript
// components/trading/OrderBook.tsx
export function OrderBook({ tokenPair }: { tokenPair: string }) {
  const { data: orderbook } = useOrderBook(tokenPair)

  if (!orderbook) return <Skeleton />

  return (
    <div className="rounded-xl bg-card p-4">
      <h3 className="mb-4 font-semibold">Order Book</h3>

      {/* Asks (Sell orders) */}
      <div className="mb-2">
        <div className="grid grid-cols-3 text-xs text-muted-foreground">
          <span>Price (USDC)</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Total</span>
        </div>
        {orderbook.asks.slice(0, 10).reverse().map((level, i) => (
          <div key={i} className="grid grid-cols-3 py-1 text-sm">
            <span className="text-red-400">{level.price.toFixed(5)}</span>
            <span className="text-right">{level.amount.toFixed(2)}</span>
            <span className="text-right text-muted-foreground">
              {level.total.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Spread */}
      <div className="my-2 border-y border-border py-2 text-center text-sm">
        Spread: {orderbook.spread.toFixed(5)}
        ({((orderbook.spread / orderbook.midPrice) * 100).toFixed(2)}%)
      </div>

      {/* Bids (Buy orders) */}
      <div>
        {orderbook.bids.slice(0, 10).map((level, i) => (
          <div key={i} className="grid grid-cols-3 py-1 text-sm">
            <span className="text-green-400">{level.price.toFixed(5)}</span>
            <span className="text-right">{level.amount.toFixed(2)}</span>
            <span className="text-right text-muted-foreground">
              {level.total.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
```

---

## 6. Real-Time Data Feeds

### 6.1 WebSocket Price Updates

```typescript
// hooks/useRealtimePrice.ts
import { useEffect, useState } from 'react'

export function useRealtimePrice(tokenAddress: string) {
  const [price, setPrice] = useState<number>(0)
  const [change24h, setChange24h] = useState<number>(0)

  useEffect(() => {
    // Connect to WebSocket
    const ws = new WebSocket(
      `wss://api.yourprovider.com/prices/${tokenAddress}`
    )

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setPrice(data.price)
      setChange24h(data.change24h)
    }

    return () => ws.close()
  }, [tokenAddress])

  return { price, change24h }
}
```

### 6.2 BitQuery GraphQL Integration

```typescript
// lib/bitquery.ts
import { GraphQLClient, gql } from 'graphql-request'

const client = new GraphQLClient('https://graphql.bitquery.io', {
  headers: {
    'X-API-KEY': process.env.BITQUERY_API_KEY!
  }
})

export async function getTokenPriceHistory(
  tokenAddress: string,
  timeframe: string
) {
  const query = gql`
    query TokenPriceHistory($address: String!, $since: ISO8601DateTime!) {
      ethereum(network: ethereum) {
        dexTrades(
          baseCurrency: { is: $address }
          quoteCurrency: { is: "0xdac17f958d2ee523a2206206994597c13d831ec7" }
          time: { since: $since }
        ) {
          timeInterval {
            minute(count: 5)
          }
          baseCurrency {
            symbol
          }
          quoteCurrency {
            symbol
          }
          tradeAmount(in: USD)
          trades: count
          quotePrice
          maximum_price: quotePrice(calculate: maximum)
          minimum_price: quotePrice(calculate: minimum)
          open_price: minimum(of: block, get: quote_price)
          close_price: maximum(of: block, get: quote_price)
        }
      }
    }
  `

  return client.request(query, {
    address: tokenAddress,
    since: getTimeframeSince(timeframe)
  })
}
```

### 6.3 TradingView Chart Integration

```typescript
// components/TradingChart.tsx
import { createChart, ColorType } from 'lightweight-charts'
import { useEffect, useRef } from 'react'

export function TradingChart({
  data,
  tokenSymbol
}: {
  data: OHLCData[],
  tokenSymbol: string
}) {
  const chartContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartContainerRef.current) return

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#0d0d0d' },
        textColor: '#d1d4dc',
      },
      width: chartContainerRef.current.clientWidth,
      height: 500,
      grid: {
        vertLines: { color: '#1e1e1e' },
        horzLines: { color: '#1e1e1e' },
      },
    })

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    })

    candlestickSeries.setData(data)

    // Volume series
    const volumeSeries = chart.addHistogramSeries({
      color: '#26a69a',
      priceFormat: { type: 'volume' },
      priceScaleId: '',
    })

    volumeSeries.setData(data.map(d => ({
      time: d.time,
      value: d.volume,
      color: d.close > d.open ? '#26a69a50' : '#ef535050'
    })))

    return () => chart.remove()
  }, [data])

  return <div ref={chartContainerRef} />
}
```

---

## 7. Smart Contract Architecture

### 7.1 DEX Router Contract (Solidity)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract DEXRouter is ReentrancyGuard {
    address public immutable factory;
    address public immutable WETH;

    event Swap(
        address indexed user,
        address indexed tokenIn,
        address indexed tokenOut,
        uint256 amountIn,
        uint256 amountOut
    );

    constructor(address _factory, address _WETH) {
        factory = _factory;
        WETH = _WETH;
    }

    /// @notice Swap exact tokens for tokens
    /// @param amountIn Amount of input tokens
    /// @param amountOutMin Minimum amount of output tokens
    /// @param path Array of token addresses
    /// @param to Recipient address
    /// @param deadline Transaction deadline
    function swapExactTokensForTokens(
        uint256 amountIn,
        uint256 amountOutMin,
        address[] calldata path,
        address to,
        uint256 deadline
    ) external nonReentrant returns (uint256[] memory amounts) {
        require(block.timestamp <= deadline, "Expired");
        require(path.length >= 2, "Invalid path");

        // Transfer tokens from user
        IERC20(path[0]).transferFrom(msg.sender, address(this), amountIn);

        // Calculate amounts
        amounts = getAmountsOut(amountIn, path);
        require(amounts[amounts.length - 1] >= amountOutMin, "Insufficient output");

        // Execute swaps
        _swap(amounts, path, to);

        emit Swap(msg.sender, path[0], path[path.length - 1], amountIn, amounts[amounts.length - 1]);

        return amounts;
    }

    /// @notice Get output amounts for a given input
    function getAmountsOut(
        uint256 amountIn,
        address[] memory path
    ) public view returns (uint256[] memory amounts) {
        require(path.length >= 2, "Invalid path");
        amounts = new uint256[](path.length);
        amounts[0] = amountIn;

        for (uint256 i; i < path.length - 1; i++) {
            (uint256 reserveIn, uint256 reserveOut) = getReserves(path[i], path[i + 1]);
            amounts[i + 1] = getAmountOut(amounts[i], reserveIn, reserveOut);
        }
    }

    /// @notice Calculate output amount with 0.3% fee
    function getAmountOut(
        uint256 amountIn,
        uint256 reserveIn,
        uint256 reserveOut
    ) public pure returns (uint256 amountOut) {
        require(amountIn > 0, "Insufficient input");
        require(reserveIn > 0 && reserveOut > 0, "Insufficient liquidity");

        uint256 amountInWithFee = amountIn * 997;
        uint256 numerator = amountInWithFee * reserveOut;
        uint256 denominator = (reserveIn * 1000) + amountInWithFee;
        amountOut = numerator / denominator;
    }

    // Internal swap logic
    function _swap(
        uint256[] memory amounts,
        address[] memory path,
        address to
    ) internal {
        for (uint256 i; i < path.length - 1; i++) {
            address pair = pairFor(path[i], path[i + 1]);
            uint256 amountOut = amounts[i + 1];

            // Transfer to pair
            if (i == 0) {
                IERC20(path[i]).transfer(pair, amounts[i]);
            }

            // Swap in pair
            IUniswapV2Pair(pair).swap(
                path[i] < path[i + 1] ? 0 : amountOut,
                path[i] < path[i + 1] ? amountOut : 0,
                i < path.length - 2 ? pairFor(path[i + 1], path[i + 2]) : to,
                new bytes(0)
            );
        }
    }

    // Helper functions (getReserves, pairFor, etc.)
    // ... implementation details
}
```

### 7.2 Limit Order Book Contract

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract LimitOrderBook is EIP712, ReentrancyGuard {
    struct Order {
        address maker;
        address tokenIn;
        address tokenOut;
        uint256 amountIn;
        uint256 amountOut;
        uint256 limitPrice;      // Price with 18 decimals
        uint256 expiresAt;
        uint256 nonce;
        bytes signature;
        OrderStatus status;
    }

    enum OrderStatus {
        OPEN,
        FILLED,
        CANCELLED
    }

    // Order hash => Order
    mapping(bytes32 => Order) public orders;

    // User => nonce (prevent replay)
    mapping(address => uint256) public nonces;

    bytes32 public constant ORDER_TYPEHASH = keccak256(
        "LimitOrder(address maker,address tokenIn,address tokenOut,uint256 amountIn,uint256 amountOut,uint256 limitPrice,uint256 expiresAt,uint256 nonce)"
    );

    event OrderCreated(bytes32 indexed orderHash, address indexed maker);
    event OrderFilled(bytes32 indexed orderHash, address indexed taker, uint256 amountOut);
    event OrderCancelled(bytes32 indexed orderHash);

    constructor() EIP712("YourDEX", "1") {}

    /// @notice Create a limit order
    function createOrder(
        address tokenIn,
        address tokenOut,
        uint256 amountIn,
        uint256 amountOut,
        uint256 limitPrice,
        uint256 expiresAt,
        bytes calldata signature
    ) external nonReentrant returns (bytes32 orderHash) {
        require(block.timestamp < expiresAt, "Expired");
        require(amountIn > 0 && amountOut > 0, "Invalid amounts");

        // Create order hash
        orderHash = keccak256(abi.encode(
            ORDER_TYPEHASH,
            msg.sender,
            tokenIn,
            tokenOut,
            amountIn,
            amountOut,
            limitPrice,
            expiresAt,
            nonces[msg.sender]
        ));

        // Verify signature
        bytes32 digest = _hashTypedDataV4(orderHash);
        address signer = ECDSA.recover(digest, signature);
        require(signer == msg.sender, "Invalid signature");

        // Store order
        orders[orderHash] = Order({
            maker: msg.sender,
            tokenIn: tokenIn,
            tokenOut: tokenOut,
            amountIn: amountIn,
            amountOut: amountOut,
            limitPrice: limitPrice,
            expiresAt: expiresAt,
            nonce: nonces[msg.sender],
            signature: signature,
            status: OrderStatus.OPEN
        });

        // Increment nonce
        nonces[msg.sender]++;

        // Lock tokens
        IERC20(tokenIn).transferFrom(msg.sender, address(this), amountIn);

        emit OrderCreated(orderHash, msg.sender);
    }

    /// @notice Fill a limit order (called by keeper or anyone)
    function fillOrder(
        bytes32 orderHash
    ) external nonReentrant {
        Order storage order = orders[orderHash];

        require(order.status == OrderStatus.OPEN, "Not open");
        require(block.timestamp < order.expiresAt, "Expired");

        // Check if current price meets limit
        uint256 currentPrice = getCurrentPrice(order.tokenIn, order.tokenOut);

        if (order.amountOut > order.amountIn) {
            // Buy order: execute if current price <= limit price
            require(currentPrice <= order.limitPrice, "Price too high");
        } else {
            // Sell order: execute if current price >= limit price
            require(currentPrice >= order.limitPrice, "Price too low");
        }

        // Mark as filled
        order.status = OrderStatus.FILLED;

        // Execute swap via router
        IERC20(order.tokenIn).approve(address(router), order.amountIn);

        address[] memory path = new address[](2);
        path[0] = order.tokenIn;
        path[1] = order.tokenOut;

        uint256[] memory amounts = IRouter(router).swapExactTokensForTokens(
            order.amountIn,
            order.amountOut,
            path,
            order.maker,
            block.timestamp + 300
        );

        emit OrderFilled(orderHash, msg.sender, amounts[1]);
    }

    /// @notice Cancel an order
    function cancelOrder(bytes32 orderHash) external {
        Order storage order = orders[orderHash];
        require(order.maker == msg.sender, "Not maker");
        require(order.status == OrderStatus.OPEN, "Not open");

        order.status = OrderStatus.CANCELLED;

        // Return tokens
        IERC20(order.tokenIn).transfer(msg.sender, order.amountIn);

        emit OrderCancelled(orderHash);
    }

    // Get current price from oracle/pool
    function getCurrentPrice(
        address tokenIn,
        address tokenOut
    ) public view returns (uint256) {
        // Implementation: query price from AMM pool or oracle
        // For now, simplified
        return 0;
    }
}
```

---

## 8. Security Best Practices

### 8.1 Smart Contract Security

1. **Reentrancy Protection**
   - Use OpenZeppelin's `ReentrancyGuard`
   - Follow checks-effects-interactions pattern

2. **Access Control**
   ```solidity
   import "@openzeppelin/contracts/access/Ownable.sol";

   contract DEX is Ownable {
       function setFee(uint256 newFee) external onlyOwner {
           require(newFee <= 100, "Fee too high"); // Max 1%
           fee = newFee;
       }
   }
   ```

3. **Integer Overflow/Underflow**
   - Solidity 0.8+ has built-in checks
   - Use SafeMath for older versions

4. **Front-Running Protection**
   - Implement commit-reveal schemes
   - Add deadline parameters
   - Use private mempools (Flashbots)

5. **Oracle Manipulation**
   - Use TWAP (Time-Weighted Average Price)
   - Multiple oracle sources
   - Minimum liquidity thresholds

6. **Gas Optimization**
   ```solidity
   // ❌ Bad: reads from storage multiple times
   function bad() external {
       uint256 total = 0;
       for (uint i = 0; i < orders.length; i++) {
           total += orders[i].amount;
       }
   }

   // ✅ Good: cache storage reads
   function good() external {
       uint256 total = 0;
       Order[] memory _orders = orders; // Cache
       uint256 length = _orders.length;
       for (uint i = 0; i < length; i++) {
           total += _orders[i].amount;
       }
   }
   ```

### 8.2 Frontend Security

1. **Input Validation**
   ```typescript
   // Validate user input
   function validateAmount(amount: string): boolean {
     const num = parseFloat(amount)
     return !isNaN(num) && num > 0 && num <= MAX_TRADE_AMOUNT
   }
   ```

2. **Slippage Protection**
   ```typescript
   const calculateMinOutput = (
     expectedOutput: bigint,
     slippage: number
   ): bigint => {
     return (expectedOutput * BigInt(10000 - slippage * 100)) / BigInt(10000)
   }
   ```

3. **Transaction Simulation**
   ```typescript
   // Simulate before executing
   const { result } = await publicClient.simulateContract({
     address: ROUTER_ADDRESS,
     abi: ROUTER_ABI,
     functionName: 'swapExactTokensForTokens',
     args: [amountIn, minAmountOut, path, to, deadline]
   })
   ```

4. **Secure Key Management**
   - Never store private keys in code
   - Use environment variables
   - Implement WalletConnect for mobile

### 8.3 Audit Checklist

- [ ] Contract audited by reputable firm (CertiK, OpenZeppelin, Trail of Bits)
- [ ] Test coverage > 90%
- [ ] Fuzz testing implemented
- [ ] Time-locked admin functions
- [ ] Emergency pause mechanism
- [ ] Bug bounty program active
- [ ] Documentation complete
- [ ] Testnet deployment tested

---

## 9. Code Examples

### 9.1 Complete Trade Flow (Frontend)

```typescript
// components/trading/TradingPanel.tsx
export function TradingPanel() {
  const [amountIn, setAmountIn] = useState('')
  const [tokenIn, setTokenIn] = useState<Token>()
  const [tokenOut, setTokenOut] = useState<Token>()
  const [slippage, setSlippage] = useState(0.5)

  const { address } = useAccount()
  const { balance } = useTokenBalance(tokenIn?.address)
  const { approve, isApproved } = useTokenApproval()
  const { swap, isPending } = useSwap()
  const { data: quote } = useQuote(tokenIn, tokenOut, amountIn)

  const handleSwap = async () => {
    if (!tokenIn || !tokenOut || !quote) return

    try {
      // Step 1: Approve if needed
      if (!isApproved) {
        await approve(tokenIn.address, ROUTER_ADDRESS, parseUnits(amountIn, 18))
      }

      // Step 2: Calculate min output with slippage
      const minAmountOut = calculateMinOutput(quote.amountOut, slippage)

      // Step 3: Execute swap
      const tx = await swap({
        tokenIn: tokenIn.address,
        tokenOut: tokenOut.address,
        amountIn: parseUnits(amountIn, 18),
        minAmountOut,
        deadline: Math.floor(Date.now() / 1000) + 1200 // 20 min
      })

      toast.success(`Swap successful! TX: ${tx.hash}`)
    } catch (error) {
      toast.error(`Swap failed: ${error.message}`)
    }
  }

  return (
    <Card>
      <TokenInput
        label="You pay"
        value={amountIn}
        onChange={setAmountIn}
        token={tokenIn}
        onSelectToken={setTokenIn}
        balance={balance}
      />

      <SwapIcon />

      <TokenInput
        label="You receive"
        value={quote?.amountOut || '0'}
        token={tokenOut}
        onSelectToken={setTokenOut}
        disabled
      />

      <PriceInfo
        rate={quote?.rate}
        slippage={slippage}
        fee={quote?.fee}
        onSlippageChange={setSlippage}
      />

      <Button
        onClick={handleSwap}
        disabled={!address || isPending || !quote}
        loading={isPending}
      >
        {!address ? 'Connect Wallet' : 'Swap'}
      </Button>
    </Card>
  )
}
```

### 9.2 Orderbook Matching Algorithm

```typescript
// lib/orderbook.ts
export class OrderbookMatcher {
  private buyOrders: LimitOrder[] = []
  private sellOrders: LimitOrder[] = []

  addOrder(order: LimitOrder) {
    if (order.orderType === 'BUY') {
      // Add to buy orders, sorted by price (descending)
      this.buyOrders.push(order)
      this.buyOrders.sort((a, b) => b.limitPrice - a.limitPrice)
    } else {
      // Add to sell orders, sorted by price (ascending)
      this.sellOrders.push(order)
      this.sellOrders.sort((a, b) => a.limitPrice - b.limitPrice)
    }

    // Try to match
    this.matchOrders()
  }

  matchOrders() {
    while (this.buyOrders.length > 0 && this.sellOrders.length > 0) {
      const bestBuy = this.buyOrders[0]
      const bestSell = this.sellOrders[0]

      // Check if match: buy price >= sell price
      if (bestBuy.limitPrice >= bestSell.limitPrice) {
        const executionPrice = bestSell.limitPrice // Sell order gets priority
        const amount = Math.min(
          Number(bestBuy.amountIn),
          Number(bestSell.amountIn)
        )

        // Execute trade on-chain
        this.executeTrade(bestBuy, bestSell, amount, executionPrice)

        // Update or remove orders
        if (Number(bestBuy.amountIn) === amount) {
          this.buyOrders.shift()
        } else {
          bestBuy.amountIn = BigInt(Number(bestBuy.amountIn) - amount)
        }

        if (Number(bestSell.amountIn) === amount) {
          this.sellOrders.shift()
        } else {
          bestSell.amountIn = BigInt(Number(bestSell.amountIn) - amount)
        }
      } else {
        // No match possible
        break
      }
    }
  }

  async executeTrade(
    buyOrder: LimitOrder,
    sellOrder: LimitOrder,
    amount: number,
    price: number
  ) {
    // Call smart contract to execute
    const tx = await orderBookContract.fillOrder(
      buyOrder.id,
      sellOrder.id,
      parseUnits(amount.toString(), 18),
      parseUnits(price.toString(), 18)
    )
    await tx.wait()

    // Emit event
    console.log(`Trade executed: ${amount} @ ${price}`)
  }

  getOrderbook(depth: number = 20): Orderbook {
    const aggregateLevels = (orders: LimitOrder[]) => {
      const levels = new Map<number, OrderbookLevel>()

      for (const order of orders) {
        const price = order.limitPrice
        const existing = levels.get(price) || {
          price,
          amount: 0,
          total: 0,
          orders: 0
        }

        existing.amount += Number(order.amountIn)
        existing.orders += 1
        levels.set(price, existing)
      }

      return Array.from(levels.values())
        .slice(0, depth)
        .map((level, i, arr) => ({
          ...level,
          total: arr.slice(0, i + 1).reduce((sum, l) => sum + l.amount, 0)
        }))
    }

    const bids = aggregateLevels(this.buyOrders)
    const asks = aggregateLevels(this.sellOrders)

    return {
      bids,
      asks,
      spread: asks[0]?.price - bids[0]?.price || 0,
      midPrice: ((asks[0]?.price || 0) + (bids[0]?.price || 0)) / 2,
      lastUpdate: Date.now()
    }
  }
}
```

---

## 10. Deployment Checklist

### 10.1 Smart Contract Deployment

```bash
# 1. Compile contracts
npx hardhat compile

# 2. Run tests
npx hardhat test
npx hardhat coverage

# 3. Deploy to testnet
npx hardhat run scripts/deploy.ts --network goerli

# 4. Verify on Etherscan
npx hardhat verify --network goerli DEPLOYED_ADDRESS "Constructor" "Args"

# 5. Deploy to mainnet (after audit!)
npx hardhat run scripts/deploy.ts --network mainnet
```

### 10.2 Frontend Deployment

```bash
# 1. Build production
bun run build

# 2. Test production build
bun run start

# 3. Deploy to Vercel/Netlify
vercel deploy --prod

# or
netlify deploy --prod
```

### 10.3 Post-Launch Monitoring

1. **Analytics**
   - Track trades, volume, TVL
   - User acquisition metrics
   - Gas usage optimization

2. **Error Tracking**
   - Sentry for frontend errors
   - Contract event monitoring
   - Failed transaction analysis

3. **Performance**
   - Page load times
   - WebSocket latency
   - RPC call optimization

4. **Security**
   - Monitor for unusual activity
   - Set up alerts for large trades
   - Track smart contract events

---

## Summary

You now have a **complete blueprint** for building a professional DEX trading interface:

✅ **Frontend**: Modern React/Next.js architecture with responsive design
✅ **Chart**: TradingView integration with real-time data
✅ **Trading**: Market and limit order support
✅ **Orderbook**: On-chain and off-chain matching systems
✅ **Blockchain**: Full Web3 integration with wagmi/viem
✅ **Smart Contracts**: Auditable, gas-optimized Solidity code
✅ **Security**: Best practices for safe trading
✅ **Deployment**: Production-ready checklist

**Next Steps:**
1. Implement the frontend layout (already started)
2. Deploy smart contracts to testnet
3. Integrate Web3 wallet connection
4. Build the orderbook system
5. Add real-time price feeds
6. Security audit
7. Mainnet launch

Good luck building your DEX! 🚀
