"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Sensor } from "@/types/sensor"
import { Activity, AlertTriangle, CheckCircle2, XCircle } from "lucide-react"

interface SensorListProps {
  sensors: Sensor[]
  selectedSensor: string | null
  onSelectSensor: (id: string) => void
}

export function SensorList({ sensors, selectedSensor, onSelectSensor }: SensorListProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "OK":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "WARNING":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "ERROR":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OK":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "WARNING":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "ERROR":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-2">
      {sensors.map((sensor) => (
        <Card
          key={sensor.id}
          className={`cursor-pointer p-4 transition-all hover:border-primary ${
            selectedSensor === sensor.id ? "border-primary bg-primary/5" : ""
          }`}
          onClick={() => onSelectSensor(sensor.id)}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                {getStatusIcon(sensor.status)}
                <h3 className="font-medium text-foreground">{sensor.name}</h3>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{sensor.location}</p>
            </div>
            <Badge variant="outline" className={getStatusColor(sensor.status)}>
              {sensor.status}
            </Badge>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div>
              <p className="text-muted-foreground">อุณหภูมิ</p>
              <p className="font-mono font-medium text-foreground">{sensor.heat}°C</p>
            </div>
            <div>
              <p className="text-muted-foreground">อัปเดตล่าสุด</p>
              <p className="font-mono text-muted-foreground">
                {new Date(sensor.lastUpdate).toLocaleTimeString("th-TH")}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
