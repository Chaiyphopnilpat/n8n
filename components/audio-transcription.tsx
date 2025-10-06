"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, Upload, Loader2 } from "lucide-react"

export function AudioTranscription() {
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [transcript, setTranscript] = useState<string>("")
  const [audioUrl, setAudioUrl] = useState<string>("")

  const handleTranscribe = async () => {
    if (!audioUrl) return

    setIsTranscribing(true)
    try {
      const response = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioUrl }),
      })

      const data = await response.json()
      if (data.error) {
        throw new Error(data.error)
      }
      setTranscript(data.text)
    } catch (error) {
      console.error("Transcription error:", error)
      setTranscript("เกิดข้อผิดพลาดในการถอดเสียง")
    } finally {
      setIsTranscribing(false)
    }
  }

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <Mic className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">ถอดเสียงอัตโนมัติ</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">URL ไฟล์เสียง</label>
          <input
            type="text"
            value={audioUrl}
            onChange={(e) => setAudioUrl(e.target.value)}
            placeholder="https://example.com/audio.mp3"
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <Button onClick={handleTranscribe} disabled={!audioUrl || isTranscribing} className="w-full">
          {isTranscribing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              กำลังถอดเสียง...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              เริ่มถอดเสียง
            </>
          )}
        </Button>

        {transcript && (
          <div className="mt-4 rounded-md border border-border bg-muted p-4">
            <p className="mb-2 text-xs font-medium text-muted-foreground">ผลการถอดเสียง:</p>
            <p className="text-sm text-foreground">{transcript}</p>
          </div>
        )}
      </div>
    </Card>
  )
}
