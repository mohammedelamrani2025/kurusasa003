"use client";

import { useEffect, useRef, useState } from "react";
import {
  createChart,
  ColorType,
  type IChartApi,
  type ISeriesApi,
  type CandlestickData,
  type Time,
  CandlestickSeries
} from "lightweight-charts";
import { fetchHistoricalOHLC, subscribeToOHLC } from "@/lib/bitquery";

interface TradingViewChartProps {
  tokenAddress: string;
  timeframe?: "1m" | "5m" | "15m" | "1h" | "4h" | "1d";
  theme?: "dark" | "light";
}

export default function TradingViewChart({
  tokenAddress,
  timeframe = "1h",
  theme = "dark"
}: TradingViewChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: theme === "dark" ? "transparent" : "#ffffff" },
        textColor: theme === "dark" ? "#9CA3AF" : "#1F2937",
      },
      grid: {
        vertLines: { color: theme === "dark" ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)" },
        horzLines: { color: theme === "dark" ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)" },
      },
      width: chartContainerRef.current.clientWidth,
      height: 500,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderColor: theme === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
      },
      rightPriceScale: {
        borderColor: theme === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
      },
      crosshair: {
        mode: 1,
      },
    });

    // Create candlestick series (v5 API)
    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#10b981",
      downColor: "#ef4444",
      borderUpColor: "#10b981",
      borderDownColor: "#ef4444",
      wickUpColor: "#10b981",
      wickDownColor: "#ef4444",
    });

    chartRef.current = chart;
    candlestickSeriesRef.current = candlestickSeries;

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth
        });
      }
    };

    window.addEventListener("resize", handleResize);

    // Load historical data
    loadHistoricalData();

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [tokenAddress, timeframe, theme]);

  const loadHistoricalData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch historical OHLC data
      const historicalData = await fetchHistoricalOHLC(tokenAddress, timeframe);

      if (candlestickSeriesRef.current && historicalData.length > 0) {
        candlestickSeriesRef.current.setData(historicalData);

        // Start real-time subscription
        const unsubscribe = subscribeToOHLC(
          tokenAddress,
          timeframe,
          (newCandle) => {
            if (candlestickSeriesRef.current) {
              candlestickSeriesRef.current.update(newCandle);
            }
          }
        );

        // Cleanup subscription on unmount
        return () => {
          if (unsubscribe) unsubscribe();
        };
      }

      setLoading(false);
    } catch (err) {
      console.error("Error loading chart data:", err);
      setError("Failed to load chart data. Using demo data instead.");

      // Fallback to demo data
      loadDemoData();
      setLoading(false);
    }
  };

  const loadDemoData = () => {
    if (!candlestickSeriesRef.current) return;

    // Generate demo data
    const demoData: CandlestickData<Time>[] = [];
    const now = Math.floor(Date.now() / 1000);
    let basePrice = 0.000234;

    for (let i = 100; i >= 0; i--) {
      const time = (now - i * 3600) as Time; // 1 hour intervals
      const open = basePrice;
      const volatility = basePrice * 0.05;
      const close = open + (Math.random() - 0.5) * volatility;
      const high = Math.max(open, close) + Math.random() * volatility * 0.5;
      const low = Math.min(open, close) - Math.random() * volatility * 0.5;

      demoData.push({
        time,
        open,
        high,
        low,
        close,
      });

      basePrice = close;
    }

    candlestickSeriesRef.current.setData(demoData);
  };

  return (
    <div className="relative w-full">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[hsl(var(--brand))] border-t-transparent" />
            <p className="text-sm text-muted-foreground">Loading chart data...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-500">
          {error}
        </div>
      )}

      <div ref={chartContainerRef} className="rounded-lg" />
    </div>
  );
}
