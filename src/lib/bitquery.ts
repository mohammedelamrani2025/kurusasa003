import { GraphQLClient } from "graphql-request";
import { createClient, Client as WSClient } from "graphql-ws";

// Bitquery API configuration
const BITQUERY_ENDPOINT = process.env.NEXT_PUBLIC_BITQUERY_ENDPOINT || "https://streaming.bitquery.io/graphql";
const BITQUERY_WSS_ENDPOINT = process.env.NEXT_PUBLIC_BITQUERY_WSS_ENDPOINT || "wss://streaming.bitquery.io/graphql";
const BITQUERY_TOKEN = process.env.NEXT_PUBLIC_BITQUERY_TOKEN || "";

// GraphQL client for queries
const graphQLClient = new GraphQLClient(BITQUERY_ENDPOINT, {
  headers: {
    Authorization: `Bearer ${BITQUERY_TOKEN}`,
  },
});

// WebSocket client for subscriptions
let wsClient: WSClient | null = null;

const getWSClient = () => {
  if (!wsClient) {
    wsClient = createClient({
      url: BITQUERY_WSS_ENDPOINT,
      connectionParams: {
        headers: {
          Authorization: `Bearer ${BITQUERY_TOKEN}`,
        },
      },
    });
  }
  return wsClient;
};

// Convert timeframe to minutes
const timeframeToMinutes = (timeframe: string): number => {
  const map: { [key: string]: number } = {
    "1m": 1,
    "5m": 5,
    "15m": 15,
    "1h": 60,
    "4h": 240,
    "1d": 1440,
  };
  return map[timeframe] || 60;
};

// Historical OHLC Query
const HISTORICAL_OHLC_QUERY = `
  query ($network: evm_network, $token: String!, $since: DateTime, $till: DateTime, $interval: Int!) {
    EVM(network: $network) {
      DEXTradeByTokens(
        where: {
          Trade: {
            Currency: { SmartContract: { is: $token } }
            PriceAsymmetry: { lt: 0.1 }
          }
          Block: { Time: { since: $since, till: $till } }
        }
        orderBy: { descendingByField: "Block_Time" }
        limit: { count: 1000 }
      ) {
        Block {
          Time(interval: { in: minutes, count: $interval })
        }
        Trade {
          open: Price(minimum: Block_Number)
          close: Price(maximum: Block_Number)
          high: Price(maximum: Trade_Price)
          low: Price(minimum: Trade_Price)
          Volume: Amount(maximum: Trade_Amount)
        }
      }
    }
  }
`;

// Real-time OHLC Subscription
const REALTIME_OHLC_SUBSCRIPTION = `
  subscription ($network: evm_network, $token: String!, $interval: Int!) {
    EVM(network: $network) {
      DEXTradeByTokens(
        where: {
          Trade: {
            Currency: { SmartContract: { is: $token } }
            PriceAsymmetry: { lt: 0.1 }
          }
        }
        orderBy: { descendingByField: "Block_Time" }
      ) {
        Block {
          Time(interval: { in: minutes, count: $interval })
        }
        Trade {
          open: Price(minimum: Block_Number)
          close: Price(maximum: Block_Number)
          high: Price(maximum: Trade_Price)
          low: Price(minimum: Trade_Price)
          Volume: Amount(maximum: Trade_Amount)
        }
      }
    }
  }
`;

import type { Time } from "lightweight-charts";

interface OHLCData {
  time: Time;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

/**
 * Fetch historical OHLC data from Bitquery
 */
export async function fetchHistoricalOHLC(
  tokenAddress: string,
  timeframe: string = "1h",
  network: string = "eth"
): Promise<OHLCData[]> {
  try {
    const interval = timeframeToMinutes(timeframe);
    const till = new Date();
    const since = new Date(till.getTime() - 7 * 24 * 60 * 60 * 1000); // 7 days ago

    const data: any = await graphQLClient.request(HISTORICAL_OHLC_QUERY, {
      network,
      token: tokenAddress,
      since: since.toISOString(),
      till: till.toISOString(),
      interval,
    });

    const trades = data?.EVM?.DEXTradeByTokens || [];

    return trades
      .map((trade: any) => ({
        time: Math.floor(new Date(trade.Block.Time).getTime() / 1000) as Time,
        open: Number.parseFloat(trade.Trade.open) || 0,
        high: Number.parseFloat(trade.Trade.high) || 0,
        low: Number.parseFloat(trade.Trade.low) || 0,
        close: Number.parseFloat(trade.Trade.close) || 0,
        volume: Number.parseFloat(trade.Trade.Volume) || 0,
      }))
      .filter((candle: OHLCData) => candle.open > 0 && candle.close > 0)
      .sort((a: OHLCData, b: OHLCData) => (a.time as number) - (b.time as number));
  } catch (error) {
    console.error("Error fetching historical OHLC:", error);
    throw error;
  }
}

/**
 * Subscribe to real-time OHLC updates from Bitquery
 */
export function subscribeToOHLC(
  tokenAddress: string,
  timeframe: string = "1h",
  onUpdate: (candle: OHLCData) => void,
  network: string = "eth"
): (() => void) | undefined {
  try {
    const interval = timeframeToMinutes(timeframe);
    const client = getWSClient();

    const unsubscribe = client.subscribe(
      {
        query: REALTIME_OHLC_SUBSCRIPTION,
        variables: {
          network,
          token: tokenAddress,
          interval,
        },
      },
      {
        next: (data: any) => {
          const trades = data?.data?.EVM?.DEXTradeByTokens || [];

          if (trades.length > 0) {
            const trade = trades[0];
            const candle: OHLCData = {
              time: Math.floor(new Date(trade.Block.Time).getTime() / 1000) as Time,
              open: Number.parseFloat(trade.Trade.open) || 0,
              high: Number.parseFloat(trade.Trade.high) || 0,
              low: Number.parseFloat(trade.Trade.low) || 0,
              close: Number.parseFloat(trade.Trade.close) || 0,
              volume: Number.parseFloat(trade.Trade.Volume) || 0,
            };

            if (candle.open > 0 && candle.close > 0) {
              onUpdate(candle);
            }
          }
        },
        error: (error) => {
          console.error("WebSocket subscription error:", error);
        },
        complete: () => {
          console.log("WebSocket subscription completed");
        },
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error("Error setting up OHLC subscription:", error);
    return undefined;
  }
}

/**
 * Get current token price from Bitquery
 */
export async function getTokenPrice(
  tokenAddress: string,
  network: string = "eth"
): Promise<number> {
  const PRICE_QUERY = `
    query ($network: evm_network, $token: String!) {
      EVM(network: $network) {
        DEXTradeByTokens(
          where: {
            Trade: { Currency: { SmartContract: { is: $token } } }
          }
          orderBy: { descendingByField: "Block_Time" }
          limit: { count: 1 }
        ) {
          Trade {
            Price
          }
        }
      }
    }
  `;

  try {
    const data: any = await graphQLClient.request(PRICE_QUERY, {
      network,
      token: tokenAddress,
    });

    const trades = data?.EVM?.DEXTradeByTokens || [];
    return trades.length > 0 ? Number.parseFloat(trades[0].Trade.Price) : 0;
  } catch (error) {
    console.error("Error fetching token price:", error);
    return 0;
  }
}
