# TradingView Chart with Bitquery API - Setup Guide

## 🎯 What's Implemented

✅ **TradingView Lightweight Charts** - Professional-grade charting library (free & open-source)
✅ **Bitquery API Integration** - Real-time crypto OHLC data from DEXs
✅ **WebSocket Subscriptions** - Live 1-second candlestick updates
✅ **Multi-Timeframe Support** - 1m, 5m, 15m, 1h, 4h, 1d
✅ **Historical Data Backfill** - Load 7 days of historical candles
✅ **Multi-Chain Support** - Ethereum, BSC, Polygon, Arbitrum, Base, Solana, etc.
✅ **Fallback Demo Data** - Works without API token for testing

## 📦 Dependencies Installed

- `lightweight-charts` - TradingView's free charting library
- `graphql-request` - GraphQL client for Bitquery queries
- `graphql-ws` - WebSocket client for real-time subscriptions

## 🔑 Setup Instructions

### Step 1: Get Bitquery API Token (FREE)

1. **Create Account**: Visit [https://account.bitquery.io/](https://account.bitquery.io/)
2. **Generate OAuth Token**: Go to [https://account.bitquery.io/user/api_v2/api_keys](https://account.bitquery.io/user/api_v2/api_keys)
3. **Copy Your Token**: You'll see your OAuth token - copy it

### Step 2: Configure Environment Variables

1. **Copy the example file**:
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local`** and add your token:
   ```env
   NEXT_PUBLIC_BITQUERY_TOKEN=your_oauth_token_here
   NEXT_PUBLIC_BITQUERY_ENDPOINT=https://streaming.bitquery.io/graphql
   NEXT_PUBLIC_BITQUERY_WSS_ENDPOINT=wss://streaming.bitquery.io/graphql
   NEXT_PUBLIC_DEFAULT_NETWORK=eth
   ```

3. **Restart the dev server**:
   ```bash
   bun run dev
   ```

### Step 3: Test the Chart

1. Navigate to the token page: `/token/[address]`
2. The chart will load with demo data if no API token is set
3. With a valid token, you'll see real OHLC data from Bitquery

## 🎨 Features

### Chart Component (`src/components/TradingViewChart.tsx`)

- **Real-time Updates**: WebSocket connection for live candlestick data
- **Responsive Design**: Automatically resizes with container
- **Dark/Light Theme**: Configurable theme support
- **Loading States**: Shows spinner while fetching data
- **Error Handling**: Graceful fallback to demo data

### Bitquery Service (`src/lib/bitquery.ts`)

Three main functions:

1. **`fetchHistoricalOHLC()`** - Get historical candlestick data
   ```typescript
   const data = await fetchHistoricalOHLC(
     "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", // Token address
     "1h",  // Timeframe: 1m, 5m, 15m, 1h, 4h, 1d
     "eth"  // Network: eth, bsc, polygon, arbitrum, base
   );
   ```

2. **`subscribeToOHLC()`** - Subscribe to real-time updates
   ```typescript
   const unsubscribe = subscribeToOHLC(
     tokenAddress,
     "1h",
     (newCandle) => {
       // Handle new candle update
       console.log("New candle:", newCandle);
     }
   );
   ```

3. **`getTokenPrice()`** - Get current token price
   ```typescript
   const price = await getTokenPrice(tokenAddress, "eth");
   ```

## 🌐 Supported Networks

Change the network in your queries/subscriptions:

- `eth` - Ethereum Mainnet
- `bsc` - Binance Smart Chain
- `polygon` - Polygon (Matic)
- `arbitrum` - Arbitrum
- `optimism` - Optimism
- `base` - Base
- `avalanche` - Avalanche
- `solana` - Solana

## 📊 Supported DEXs

Bitquery aggregates data from 100+ DEXs including:

- **Ethereum**: Uniswap, SushiSwap, Curve, Balancer
- **BSC**: PancakeSwap, BiSwap, ApeSwap
- **Solana**: Raydium, Orca, Pumpfun, Jupiter
- And many more...

## 🔧 Customization

### Change Token Address

In `src/app/token/[address]/page.tsx`, update:

```typescript
const tokenAddress = "0xYourTokenAddress"; // Replace with actual token
```

### Modify Chart Appearance

In `src/components/TradingViewChart.tsx`, customize colors:

```typescript
const candlestickSeries = chart.addCandlestickSeries({
  upColor: "#10b981",      // Green for bullish candles
  downColor: "#ef4444",    // Red for bearish candles
  borderUpColor: "#10b981",
  borderDownColor: "#ef4444",
  wickUpColor: "#10b981",
  wickDownColor: "#ef4444",
});
```

### Add Technical Indicators

TradingView Lightweight Charts supports various indicators. Example:

```typescript
// Add volume histogram
const volumeSeries = chart.addHistogramSeries({
  color: "#26a69a",
  priceFormat: {
    type: "volume",
  },
});
```

## 📚 Resources

- **Bitquery Documentation**: [https://docs.bitquery.io/](https://docs.bitquery.io/)
- **TradingView Docs**: [https://tradingview.github.io/lightweight-charts/](https://tradingview.github.io/lightweight-charts/)
- **Bitquery IDE**: [https://graphql.bitquery.io/](https://graphql.bitquery.io/) - Test queries
- **Telegram Support**: [Bitquery Developers](https://t.me/Bloxy_info)

## ⚡ Performance Notes

- **Demo Mode**: Chart works without API token (uses generated data)
- **Rate Limits**: Bitquery free tier has rate limits
- **WebSocket**: One connection per token/timeframe
- **Caching**: Consider implementing client-side caching for better UX

## 🚀 Next Steps

1. ✅ Get Bitquery API token
2. ✅ Add environment variables
3. ✅ Test with real token data
4. 🔄 Customize chart colors/theme
5. 🔄 Add more technical indicators
6. 🔄 Implement token price ticker updates
7. 🔄 Add volume chart below candlesticks

## 💡 Pro Tips

- **Test Queries**: Use [Bitquery IDE](https://graphql.bitquery.io/) to test GraphQL queries
- **Network Selection**: Match the network with your token's blockchain
- **Timeframe**: Start with 1h for good balance of data vs performance
- **Token Address**: Use checksummed Ethereum addresses (0x...)

---

**Need Help?**
- Email: support@bitquery.io
- Telegram: [@Bloxy_info](https://t.me/Bloxy_info)
