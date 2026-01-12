"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { OrderPanel } from "@/components/order-panel";
import { FearAndGreedMonitor } from "@/components/fear-and-greed-monitor";
import { ActivityLog } from "@/components/activity-log";
import type { ActivityLogEntry } from "@/lib/types";
import { initialActivityLogs } from "@/lib/data";

export function Dashboard() {
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>(initialActivityLogs);

  const addActivityLog = (log: Omit<ActivityLogEntry, 'id' | 'timestamp' | 'status'>) => {
    const newLog: ActivityLogEntry = {
      id: (activityLogs.length + 1).toString(),
      timestamp: new Date(),
      status: "Pending",
      ...log,
    };
    setActivityLogs(prevLogs => [newLog, ...prevLogs]);
  };


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Sidebar />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <DashboardHeader />
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
          <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
            <OrderPanel addActivityLog={addActivityLog} />
            <ActivityLog logs={activityLogs} />
          </div>
          <div className="grid auto-rows-max items-start gap-4 md:gap-8">
            <FearAndGreedMonitor />
          </div>
        </main>
      </div>
    </div>
  );
}
