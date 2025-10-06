"use client"

import { useState } from "react"
import { SensorMap } from "@/components/sensor-map"
import { SensorList } from "@/components/sensor-list"
import { SensorStats } from "@/components/sensor-stats"
import { AudioTranscription } from "@/components/audio-transcription"
import { useSensorData } from "@/hooks/use-sensor-data"

export default function Home() {
  const { sensors, stats } = useSensorData()
  const [selectedSensor, setSelectedSensor] = useState<string | null>(null)

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">ระบบติดตามเซ็นเซอร์แบบเรียลไทม์</h1>
            <p className="text-sm text-muted-foreground">Digital Twin Monitoring System</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">สถานะระบบ</p>
              <p className="text-sm font-medium text-primary">ออนไลน์</p>
            </div>
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 border-r border-border bg-card overflow-y-auto">
          <div className="p-4">
            <h2 className="mb-4 text-lg font-semibold text-foreground">รายการเซ็นเซอร์</h2>
            <SensorStats stats={stats} />
            <div className="mt-6">
              <SensorList sensors={sensors} selectedSensor={selectedSensor} onSelectSensor={setSelectedSensor} />
            </div>
            <div className="mt-6">
              <AudioTranscription />
            </div>
          </div>
        </aside>

        {/* Map */}
        <main className="flex-1">
          <SensorMap sensors={sensors} selectedSensor={selectedSensor} onSelectSensor={setSelectedSensor} />
        </main>
      </div>
    </div>
  )
}
