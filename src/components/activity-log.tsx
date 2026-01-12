"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ActivityLogEntry } from "@/lib/types";
import { format } from "date-fns";

type ActivityLogProps = {
  logs: ActivityLogEntry[];
};

const StatusBadge = ({ status }: { status: ActivityLogEntry["status"] }) => {
  switch (status) {
    case "Filled":
      return <Badge variant="default" className="bg-accent hover:bg-accent">Filled</Badge>;
    case "Pending":
      return <Badge variant="secondary">Pending</Badge>;
    case "Canceled":
      return <Badge variant="destructive">Canceled</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
};

export function ActivityLog({ logs }: ActivityLogProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
        <CardDescription>
          A log of all recent trading activities and orders.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative max-h-[400px] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Side</TableHead>
                <TableHead>Symbol</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id} className="font-code text-sm">
                  <TableCell>
                    {format(log.timestamp, "yyyy-MM-dd HH:mm:ss")}
                  </TableCell>
                  <TableCell>{log.type}</TableCell>
                  <TableCell
                    className={
                      log.action === "buy" ? "text-green-500" : "text-red-500"
                    }
                  >
                    {log.action.toUpperCase()}
                  </TableCell>
                  <TableCell>{log.symbol}</TableCell>
                  <TableCell className="text-right">{log.quantity.toFixed(4)}</TableCell>
                  <TableCell className="text-right">
                    {log.price ? `$${log.price.toFixed(2)}` : "Market"}
                  </TableCell>
                  <TableCell className="text-center">
                    <StatusBadge status={log.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
