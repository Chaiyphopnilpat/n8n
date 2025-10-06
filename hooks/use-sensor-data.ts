"use client"

import { useState, useEffect } from "react"
import type { Sensor, SensorStats } from "@/types/sensor"

const INITIAL_SENSORS: Sensor[] = [
  {
    id: "sensor-1",
    name: "เซ็นเซอร์ที่ 1",
    location: "สยาม",
    lat: 13.7463,
    lng: 100.5342,
    heat: 28.5,
    status: "OK",
    lastUpdate: new Date().toISOString(),
  },
  {
    id: "sensor-2",
    name: "เซ็นเซอร์ที่ 2",
    location: "สุขุมวิท",
    lat: 13.7367,
    lng: 100.5608,
    heat: 32.1,
    status: "WARNING",
    lastUpdate: new Date().toISOString(),
  },
  {
    id: "sensor-3",
    name: "เซ็นเซอร์ที่ 3",
    location: "สาทร",
    lat: 13.7244,
    lng: 100.5316,
    heat: 45.8,
    status: "ERROR",
    lastUpdate: new Date().toISOString(),
  },
  {
    id: "sensor-4",
    name: "เซ็นเซอร์ที่ 4",
    location: "ราชเทวี",
    lat: 13.7563,
    lng: 100.5308,
    heat: 27.3,
    status: "OK",
    lastUpdate: new Date().toISOString(),
  },
  {
    id: "sensor-5",
    name: "เซ็นเซอร์ที่ 5",
    location: "ห้วยขวาง",
    lat: 13.7794,
    lng: 100.5698,
    heat: 29.7,
    status: "OK",
    lastUpdate: new Date().toISOString(),
  },
]

export function useSensorData() {
  const [sensors, setSensors] = useState<Sensor[]>(INITIAL_SENSORS)
  const [stats, setStats] = useState<SensorStats>({ ok: 0, warning: 0, error: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prevSensors) =>
        prevSensors.map((sensor) => {
          // Simulate position change (small random movement)
          const latChange = (Math.random() - 0.5) * 0.002
          const lngChange = (Math.random() - 0.5) * 0.002

          // Simulate heat change
          let newHeat = sensor.heat + (Math.random() - 0.5) * 2
          newHeat = Math.max(20, Math.min(50, newHeat))

          // Determine status based on heat
          let newStatus: "OK" | "WARNING" | "ERROR" = "OK"
          if (newHeat > 40) {
            newStatus = "ERROR"
          } else if (newHeat > 30) {
            newStatus = "WARNING"
          }

          return {
            ...sensor,
            lat: sensor.lat + latChange,
            lng: sensor.lng + lngChange,
            heat: Math.round(newHeat * 10) / 10,
            status: newStatus,
            lastUpdate: new Date().toISOString(),
          }
        }),
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const newStats = sensors.reduce(
      (acc, sensor) => {
        if (sensor.status === "OK") acc.ok++
        else if (sensor.status === "WARNING") acc.warning++
        else if (sensor.status === "ERROR") acc.error++
        return acc
      },
      { ok: 0, warning: 0, error: 0 },
    )
    setStats(newStats)
  }, [sensors])

  return { sensors, stats }
}
