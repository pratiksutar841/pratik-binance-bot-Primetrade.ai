"use client"

import { useState } from "react"
import { Bot, BrainCircuit, Loader2 } from "lucide-react"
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
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { fearAndGreedIndexMonitorAction } from "@/app/actions"
import type { FearAndGreedIndexMonitorOutput } from "@/ai/flows/fear-and-greed-index-monitor"
import { useToast } from "@/hooks/use-toast"


export function FearAndGreedMonitor() {
    const [indexValue, setIndexValue] = useState(50);
    const [strategy, setStrategy] = useState("Balanced, looking for medium-term gains.");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<FearAndGreedIndexMonitorOutput | null>(null);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setResult(null);

        try {
            const res = await fearAndGreedIndexMonitorAction({
                fearAndGreedIndex: indexValue,
                currentTradingStrategy: strategy,
            });
            setResult(res);
        } catch (error) {
            console.error("Error getting AI suggestion:", error);
            toast({
              variant: "destructive",
              title: "AI Error",
              description: "Could not get a suggestion from the AI assistant.",
            })
        } finally {
            setIsLoading(false);
        }
    }

    const getSliderColor = (value: number) => {
        if (value <= 25) return "bg-red-600";
        if (value <= 49) return "bg-orange-500";
        if (value <= 51) return "bg-yellow-400";
        if (value <= 74) return "bg-green-400";
        return "bg-green-600";
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
            <BrainCircuit className="h-6 w-6" />
            Intelligent Index Monitor
        </CardTitle>
        <CardDescription>
          Get AI-powered insights based on the Fear & Greed Index.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="fear-greed-index">Fear & Greed Index: <span className="font-bold">{indexValue}</span></Label>
                <Slider
                    id="fear-greed-index"
                    min={0}
                    max={100}
                    step={1}
                    value={[indexValue]}
                    onValueChange={(value) => setIndexValue(value[0])}
                    className="[&>span>span]:bg-primary"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="trading-strategy">Current Trading Strategy</Label>
                <Textarea
                    id="trading-strategy"
                    placeholder="e.g., Aggressive growth, long-term hold, etc."
                    value={strategy}
                    onChange={(e) => setStrategy(e.target.value)}
                    className="font-code"
                />
            </div>
             {result && (
                <Card className="bg-muted/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                           <Bot className="h-5 w-5 text-primary" /> AI Suggestion
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                        <p><strong className="text-primary">Action:</strong> {result.suggestedAction}</p>
                        <p><strong className="text-primary">Reasoning:</strong> {result.reasoning}</p>
                    </CardContent>
                </Card>
            )}
        </CardContent>
        <CardFooter>
          <Button className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : "Get Suggestion"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
