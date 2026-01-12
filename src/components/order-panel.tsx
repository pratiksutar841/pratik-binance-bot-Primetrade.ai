"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { tradingPairs } from "@/lib/data"
import type { ActivityLogEntry } from "@/lib/types"
import { Separator } from "./ui/separator"
import { useToast } from "@/hooks/use-toast"

type OrderPanelProps = {
  addActivityLog: (log: Omit<ActivityLogEntry, 'id' | 'timestamp' | 'status'>) => void;
};

const orderSchema = z.object({
  symbol: z.string().min(1, "Symbol is required"),
  side: z.enum(["buy", "sell"]),
  quantity: z.coerce.number().positive("Quantity must be positive"),
  price: z.coerce.number().optional(),
  stopPrice: z.coerce.number().optional(),
  limitPrice: z.coerce.number().optional(),
  takeProfit: z.coerce.number().optional(),
  stopLoss: z.coerce.number().optional(),
  timeInForce: z.string().optional(),
  lowerPrice: z.coerce.number().optional(),
  upperPrice: z.coerce.number().optional(),
  gridLevels: z.coerce.number().optional(),
  duration: z.coerce.number().optional(),
});

type OrderFormData = z.infer<typeof orderSchema>;


export function OrderPanel({ addActivityLog }: OrderPanelProps) {
  const { toast } = useToast();
  const form = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      symbol: "BTC/USDT",
      side: "buy",
      quantity: 0,
    },
  });

  const onSubmit = (data: OrderFormData, type: string) => {
    addActivityLog({
        type,
        action: data.side,
        symbol: data.symbol,
        quantity: data.quantity,
        price: data.price || data.limitPrice,
        details: JSON.stringify(data),
    });
    toast({
      title: "Order Placed",
      description: `${type} ${data.side} order for ${data.quantity} ${data.symbol.split('/')[0]} has been submitted.`,
      className: "bg-accent text-accent-foreground"
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Place Order</CardTitle>
        <CardDescription>
          Select an order type and fill in the details below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="symbol">Trading Pair</Label>
              <Select onValueChange={(value) => form.setValue('symbol', value)} defaultValue={form.getValues('symbol')}>
                <SelectTrigger id="symbol">
                  <SelectValue placeholder="Select trading pair" />
                </SelectTrigger>
                <SelectContent>
                  {tradingPairs.map(pair => <SelectItem key={pair} value={pair}>{pair}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label>Side</Label>
              <RadioGroup defaultValue="buy" className="flex gap-4" onValueChange={(value: "buy" | "sell") => form.setValue('side', value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="buy" id="buy"/>
                  <Label htmlFor="buy" className="text-green-500">Buy / Long</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sell" id="sell" />
                  <Label htmlFor="sell" className="text-red-500">Sell / Short</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </form>
        <Tabs defaultValue="market" className="w-full mt-6">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="limit">Limit</TabsTrigger>
            <TabsTrigger value="stop-limit">Stop-Limit</TabsTrigger>
            <TabsTrigger value="oco">OCO</TabsTrigger>
            <TabsTrigger value="twap">TWAP</TabsTrigger>
            <TabsTrigger value="grid">Grid</TabsTrigger>
          </TabsList>
          
          <div className="pt-6">
            <TabsContent value="market">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="quantity-market">Quantity</Label>
                <Input id="quantity-market" placeholder="0.00" type="number" {...form.register('quantity')} />
              </div>
            </TabsContent>
            <TabsContent value="limit">
               <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <Label htmlFor="price-limit">Limit Price</Label>
                  <Input id="price-limit" placeholder="50000.00" type="number" {...form.register('price')} />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <Label htmlFor="quantity-limit">Quantity</Label>
                  <Input id="quantity-limit" placeholder="0.00" type="number" {...form.register('quantity')} />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="stop-limit">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="stop-price">Stop Price</Label>
                    <Input id="stop-price" placeholder="49500.00" type="number" {...form.register('stopPrice')} />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="limit-price">Limit Price</Label>
                    <Input id="limit-price" placeholder="49550.00" type="number" {...form.register('limitPrice')}/>
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="quantity-stop-limit">Quantity</Label>
                    <Input id="quantity-stop-limit" placeholder="0.00" type="number" {...form.register('quantity')}/>
                  </div>
                </div>
            </TabsContent>
             <TabsContent value="oco">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="price-oco">Price</Label>
                    <Input id="price-oco" placeholder="50000.00" type="number" {...form.register('price')} />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="take-profit">Take Profit</Label>
                    <Input id="take-profit" placeholder="51000.00" type="number" {...form.register('takeProfit')} />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="stop-loss">Stop Loss</Label>
                    <Input id="stop-loss" placeholder="49000.00" type="number" {...form.register('stopLoss')} />
                  </div>
                </div>
                 <div className="mt-4 flex flex-col space-y-1.5">
                    <Label htmlFor="quantity-oco">Quantity</Label>
                    <Input id="quantity-oco" placeholder="0.00" type="number" {...form.register('quantity')} />
                  </div>
            </TabsContent>
            <TabsContent value="twap">
                <p className="text-sm text-muted-foreground mb-4">Splits a large order into smaller chunks to execute over time.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="quantity-twap">Total Quantity</Label>
                    <Input id="quantity-twap" placeholder="10.00" type="number" {...form.register('quantity')} />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="duration-twap">Duration (minutes)</Label>
                    <Input id="duration-twap" placeholder="60" type="number" {...form.register('duration')} />
                  </div>
                </div>
            </TabsContent>
            <TabsContent value="grid">
                <p className="text-sm text-muted-foreground mb-4">Automated buy-low/sell-high within a specified price range.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="lower-price">Lower Price</Label>
                    <Input id="lower-price" placeholder="45000" type="number" {...form.register('lowerPrice')} />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="upper-price">Upper Price</Label>
                    <Input id="upper-price" placeholder="55000" type="number" {...form.register('upperPrice')} />
                  </div>
                   <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="grid-levels">Grid Levels</Label>
                    <Input id="grid-levels" placeholder="10" type="number" {...form.register('gridLevels')} />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="quantity-grid">Amount per grid</Label>
                    <Input id="quantity-grid" placeholder="0.01" type="number" {...form.register('quantity')} />
                  </div>
                </div>
            </TabsContent>
          </div>

        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={form.handleSubmit((data) => onSubmit(data, 'Market'))}>Place Order</Button>
      </CardFooter>
    </Card>
  )
}
