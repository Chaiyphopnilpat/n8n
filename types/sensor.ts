export interface Sensor {
  id: string
  name: string
  location: string
  lat: number
  lng: number
  heat: number
  status: "OK" | "WARNING" | "ERROR"
  lastUpdate: string
}

export interface SensorStats {
  ok: number
  warning: number
  error: number
}
