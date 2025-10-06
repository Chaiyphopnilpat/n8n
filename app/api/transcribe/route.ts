import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { audioUrl } = await request.json()

    if (!audioUrl) {
      return NextResponse.json({ error: "Audio URL is required" }, { status: 400 })
    }

    // AssemblyAI API configuration
    const apiKey = "d98cacfb49e44e81a05060635270a14f"
    const apiUrl = "https://api.assemblyai.com/v2"

    // Submit audio for transcription
    const uploadResponse = await fetch(`${apiUrl}/transcript`, {
      method: "POST",
      headers: {
        authorization: apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        audio_url: audioUrl,
        speech_model: "universal",
      }),
    })

    const uploadData = await uploadResponse.json()
    const transcriptId = uploadData.id

    // Poll for transcription result
    let transcriptData
    while (true) {
      const pollingResponse = await fetch(`${apiUrl}/transcript/${transcriptId}`, {
        headers: {
          authorization: apiKey,
        },
      })

      transcriptData = await pollingResponse.json()

      if (transcriptData.status === "completed") {
        break
      } else if (transcriptData.status === "error") {
        throw new Error(transcriptData.error)
      }

      // Wait 1 second before polling again
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }

    return NextResponse.json({ text: transcriptData.text })
  } catch (error) {
    console.error("Transcription error:", error)
    return NextResponse.json({ error: "Transcription failed" }, { status: 500 })
  }
}
