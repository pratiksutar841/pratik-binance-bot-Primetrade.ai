"use server";

import {
  fearAndGreedIndexMonitor,
  type FearAndGreedIndexMonitorInput,
  type FearAndGreedIndexMonitorOutput,
} from "@/ai/flows/fear-and-greed-index-monitor";

export async function fearAndGreedIndexMonitorAction(
  input: FearAndGreedIndexMonitorInput
): Promise<FearAndGreedIndexMonitorOutput> {
  return await fearAndGreedIndexMonitor(input);
}
