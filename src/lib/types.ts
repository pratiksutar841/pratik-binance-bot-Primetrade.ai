export type ActivityLogEntry = {
  id: string;
  timestamp: Date;
  type: string;
  action: "buy" | "sell";
  symbol: string;
  quantity: number;
  price?: number;
  status: "Filled" | "Pending" | "Canceled";
  details?: string;
};
