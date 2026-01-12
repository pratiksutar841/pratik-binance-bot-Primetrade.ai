import type { ActivityLogEntry } from "./types";

export const tradingPairs = [
  "BTC/USDT",
  "ETH/USDT",
  "BNB/USDT",
  "SOL/USDT",
  "XRP/USDT",
  "ADA/USDT",
  "DOGE/USDT",
];

export const initialActivityLogs: ActivityLogEntry[] = [
  {
    id: "1",
    timestamp: new Date(Date.now() - 5 * 60000),
    type: "Market",
    action: "buy",
    symbol: "BTC/USDT",
    quantity: 0.05,
    price: 67123.45,
    status: "Filled",
  },
  {
    id: "2",
    timestamp: new Date(Date.now() - 15 * 60000),
    type: "Limit",
    action: "sell",
    symbol: "ETH/USDT",
    quantity: 1.2,
    price: 3805.50,
    status: "Filled",
  },
  {
    id: "3",
    timestamp: new Date(Date.now() - 30 * 60000),
    type: "Stop-Limit",
    action: "buy",
    symbol: "SOL/USDT",
    quantity: 10,
    price: 165.00,
    status: "Pending",
  },
    {
    id: "4",
    timestamp: new Date(Date.now() - 45 * 60000),
    type: "Market",
    action: "sell",
    symbol: "DOGE/USDT",
    quantity: 10000,
    price: 0.158,
    status: "Filled",
  },
  {
    id: "5",
    timestamp: new Date(Date.now() - 60 * 60000),
    type: "Limit",
    action: "buy",
    symbol: "ADA/USDT",
    quantity: 500,
    price: 0.45,
    status: "Canceled",
  },
];
