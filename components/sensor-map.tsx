"use client"

import { useEffect, useRef, useState } from "react"
import { Loader } from "@googlemaps/js-api-loader"
import type { Sensor } from "@/types/sensor"
import type { google } from "google-maps"

declare global {
  interface Window {
    google: typeof google
  }
}

interface SensorMapProps {
  sensors: Sensor[]
  selectedSensor: string | null
  onSelectSensor: (id: string) => void
}

export function SensorMap({ sensors, selectedSensor, onSelectSensor }: SensorMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState(null)
  const markersRef = useRef(new Map())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function initMap() {
      try {
        const response = await fetch("/api/maps-config")
        const { apiKey } = await response.json()

        const loader = new Loader({
          apiKey,
          version: "weekly",
        })

        await loader.load()

        if (mapRef.current && !map) {
          const newMap = new window.google.maps.Map(mapRef.current, {
            center: { lat: 13.7563, lng: 100.5018 }, // Bangkok
            zoom: 12,
            styles: [
              { elementType: "geometry", stylers: [{ color: "#1a1a1a" }] },
              { elementType: "labels.text.stroke", stylers: [{ color: "#0a0a0a" }] },
              { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
              {
                featureType: "administrative.locality",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d59563" }],
              },
              {
                featureType: "poi",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d59563" }],
              },
              {
                featureType: "poi.park",
                elementType: "geometry",
                stylers: [{ color: "#263c3f" }],
              },
              {
                featureType: "poi.park",
                elementType: "labels.text.fill",
                stylers: [{ color: "#6b9a76" }],
              },
              {
                featureType: "road",
                elementType: "geometry",
                stylers: [{ color: "#2c2c2c" }],
              },
              {
                featureType: "road",
                elementType: "geometry.stroke",
                stylers: [{ color: "#212a37" }],
              },
              {
                featureType: "road",
                elementType: "labels.text.fill",
                stylers: [{ color: "#9ca5b3" }],
              },
              {
                featureType: "road.highway",
                elementType: "geometry",
                stylers: [{ color: "#3a3a3a" }],
              },
              {
                featureType: "road.highway",
                elementType: "geometry.stroke",
                stylers: [{ color: "#1f2835" }],
              },
              {
                featureType: "road.highway",
                elementType: "labels.text.fill",
                stylers: [{ color: "#f3d19c" }],
              },
              {
                featureType: "transit",
                elementType: "geometry",
                stylers: [{ color: "#2f3948" }],
              },
              {
                featureType: "transit.station",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d59563" }],
              },
              {
                featureType: "water",
                elementType: "geometry",
                stylers: [{ color: "#17263c" }],
              },
              {
                featureType: "water",
                elementType: "labels.text.fill",
                stylers: [{ color: "#515c6d" }],
              },
              {
                featureType: "water",
                elementType: "labels.text.stroke",
                stylers: [{ color: "#17263c" }],
              },
            ],
          })
          setMap(newMap)
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Failed to load Google Maps:", error)
        setIsLoading(false)
      }
    }

    initMap()
  }, [map])

  // Update markers
  useEffect(() => {
    if (!map) return

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.setMap(null))
    markersRef.current.clear()

    // Add new markers
    sensors.forEach((sensor) => {
      const color = sensor.status === "OK" ? "#4ade80" : sensor.status === "WARNING" ? "#fbbf24" : "#ef4444"

      const marker = new window.google.maps.Marker({
        position: { lat: sensor.lat, lng: sensor.lng },
        map,
        title: sensor.name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: color,
          fillOpacity: 0.8,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      })

      marker.addListener("click", () => {
        onSelectSensor(sensor.id)
        map.panTo({ lat: sensor.lat, lng: sensor.lng })
      })

      markersRef.current.set(sensor.id, marker)
    })
  }, [map, sensors, onSelectSensor])

  // Handle selected sensor
  useEffect(() => {
    if (!map || !selectedSensor) return

    const sensor = sensors.find((s) => s.id === selectedSensor)
    if (sensor) {
      map.panTo({ lat: sensor.lat, lng: sensor.lng })
      map.setZoom(14)
    }
  }, [map, selectedSensor, sensors])

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-zinc-900">
        <div className="text-zinc-400">กำลังโหลดแผนที่...</div>
      </div>
    )
  }

  return <div ref={mapRef} className="h-full w-full" />
}
