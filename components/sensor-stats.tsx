"use client"

import { Card } from "@/components/ui/card"
import type { SensorStats as Stats } from "@/types/sensor"

interface SensorStatsProps {
  stats: Stats
}

export function SensorStats({ stats }: SensorStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Card className="bg-green-500/10 border-green-500/20 p-3">
        <p className="text-xs text-green-500">ปกติ</p>
        <p className="text-2xl font-bold text-green-500">{stats.ok}</p>
      </Card>
      <Card className="bg-yellow-500/10 border-yellow-500/20 p-3">
        <p className="text-xs text-yellow-500">เตือน</p>
        <p className="text-2xl font-bold text-yellow-500">{stats.warning}</p>
      </Card>
      <Card className="bg-red-500/10 border-red-500/20 p-3">
        <p className="text-xs text-red-500">ผิดปกติ</p>
        <p className="text-2xl font-bold text-red-500">{stats.error}</p>
      </Card>
    </div>
  )
}
