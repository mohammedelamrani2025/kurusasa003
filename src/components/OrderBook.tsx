"use client";

import { useState, useEffect } from "react";

interface OrderbookLevel {
  price: number;
  amount: number;
  total: number;
}

interface OrderbookData {
  bids: OrderbookLevel[];
  asks: OrderbookLevel[];
  spread: number;
  spreadPercent: number;
}

export default function OrderBook({ tokenPair }: { tokenPair: string }) {
  const [orderbook, setOrderbook] = useState<OrderbookData | null>(null);
  const [maxTotal, setMaxTotal] = useState<number>(0);

  // Mock data for demonstration
  useEffect(() => {
    // In production, this would connect to WebSocket or API
    const mockOrderbook: OrderbookData = {
      bids: [
        { price: 3.8509, amount: 1250.5, total: 1250.5 },
        { price: 3.8508, amount: 890.2, total: 2140.7 },
        { price: 3.8507, amount: 1560.8, total: 3701.5 },
        { price: 3.8506, amount: 750.3, total: 4451.8 },
        { price: 3.8505, amount: 2100.0, total: 6551.8 },
        { price: 3.8504, amount: 980.5, total: 7532.3 },
        { price: 3.8503, amount: 1340.2, total: 8872.5 },
        { price: 3.8502, amount: 670.9, total: 9543.4 },
        { price: 3.8501, amount: 1890.1, total: 11433.5 },
        { price: 3.8500, amount: 2250.6, total: 13684.1 },
      ],
      asks: [
        { price: 3.8510, amount: 1120.3, total: 1120.3 },
        { price: 3.8511, amount: 940.7, total: 2061.0 },
        { price: 3.8512, amount: 1450.2, total: 3511.2 },
        { price: 3.8513, amount: 820.5, total: 4331.7 },
        { price: 3.8514, amount: 1980.4, total: 6312.1 },
        { price: 3.8515, amount: 1100.8, total: 7412.9 },
        { price: 3.8516, amount: 1560.0, total: 8972.9 },
        { price: 3.8517, amount: 730.2, total: 9703.1 },
        { price: 3.8518, amount: 1670.5, total: 11373.6 },
        { price: 3.8519, amount: 2340.1, total: 13713.7 },
      ],
      spread: 0.0001,
      spreadPercent: 0.0026,
    };

    setOrderbook(mockOrderbook);

    // Calculate max total for bar visualization
    const allTotals = [
      ...mockOrderbook.bids.map((b) => b.total),
      ...mockOrderbook.asks.map((a) => a.total),
    ];
    setMaxTotal(Math.max(...allTotals));

    // Simulate real-time updates
    const interval = setInterval(() => {
      // In production, this would be WebSocket updates
      setOrderbook((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          bids: prev.bids.map((bid) => ({
            ...bid,
            amount: bid.amount * (0.95 + Math.random() * 0.1),
          })),
          asks: prev.asks.map((ask) => ({
            ...ask,
            amount: ask.amount * (0.95 + Math.random() * 0.1),
          })),
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [tokenPair]);

  if (!orderbook) {
    return (
      <div className="rounded-3xl bg-card p-6 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-32 bg-muted rounded"></div>
          <div className="space-y-2">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-4 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Order Book</h3>
        <div className="text-sm text-muted-foreground">
          Spread: {orderbook.spreadPercent.toFixed(2)}%
        </div>
      </div>

      {/* Column Headers */}
      <div className="mb-2 grid grid-cols-3 gap-2 text-xs font-medium text-muted-foreground">
        <div>Price (USDC)</div>
        <div className="text-right">Amount</div>
        <div className="text-right">Total</div>
      </div>

      {/* Asks (Sell Orders) - Reversed to show lowest first */}
      <div className="mb-3 space-y-0.5">
        {orderbook.asks
          .slice(0, 10)
          .reverse()
          .map((ask, index) => (
            <OrderbookRow
              key={`ask-${index}`}
              price={ask.price}
              amount={ask.amount}
              total={ask.total}
              maxTotal={maxTotal}
              type="ask"
            />
          ))}
      </div>

      {/* Current Price / Spread */}
      <div className="my-3 rounded-xl bg-background/50 p-3 text-center">
        <div className="text-xs text-muted-foreground">Current Price</div>
        <div className="mt-1 text-xl font-bold text-green-400">
          {((orderbook.asks[0].price + orderbook.bids[0].price) / 2).toFixed(5)}
        </div>
        <div className="mt-1 text-xs text-muted-foreground">
          ↕ {orderbook.spread.toFixed(5)} USDC
        </div>
      </div>

      {/* Bids (Buy Orders) */}
      <div className="space-y-0.5">
        {orderbook.bids.slice(0, 10).map((bid, index) => (
          <OrderbookRow
            key={`bid-${index}`}
            price={bid.price}
            amount={bid.amount}
            total={bid.total}
            maxTotal={maxTotal}
            type="bid"
          />
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-background/50 p-3 text-sm">
        <div>
          <div className="text-xs text-muted-foreground">Best Bid</div>
          <div className="mt-1 font-semibold text-green-400">
            {orderbook.bids[0].price.toFixed(5)}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Best Ask</div>
          <div className="mt-1 font-semibold text-red-400">
            {orderbook.asks[0].price.toFixed(5)}
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderbookRow({
  price,
  amount,
  total,
  maxTotal,
  type,
}: {
  price: number;
  amount: number;
  total: number;
  maxTotal: number;
  type: "bid" | "ask";
}) {
  const percentage = (total / maxTotal) * 100;

  return (
    <div className="group relative cursor-pointer hover:bg-white/5 transition-colors">
      {/* Background bar */}
      <div
        className={`absolute right-0 top-0 bottom-0 opacity-20 ${
          type === "bid" ? "bg-green-500" : "bg-red-500"
        }`}
        style={{ width: `${percentage}%` }}
      />

      {/* Content */}
      <div className="relative grid grid-cols-3 gap-2 py-1.5 px-2 text-sm">
        <div className={type === "bid" ? "text-green-400" : "text-red-400"}>
          {price.toFixed(5)}
        </div>
        <div className="text-right tabular-nums">{amount.toFixed(2)}</div>
        <div className="text-right tabular-nums text-muted-foreground">
          {total.toFixed(2)}
        </div>
      </div>

      {/* Hover tooltip (optional) */}
      <div className="absolute left-0 top-full z-10 mt-1 hidden group-hover:block whitespace-nowrap rounded-lg bg-popover px-3 py-2 text-xs shadow-lg">
        <div>Total: {(price * amount).toFixed(2)} USDC</div>
        <div>Avg Price: {price.toFixed(5)}</div>
      </div>
    </div>
  );
}
