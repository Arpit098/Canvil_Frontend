"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { decodeCanvasId } from "@/lib/utils"
import CanvasBoard from "@/components/canvas/CanvasBoard"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
// import { useRoomStore } from "@/store/useRoomStore" // Maybe needed later to fetch room details by invite code

export default function CanvasPage() {
  const params = useParams()
  const canvasId = params.canvasId as string
  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [decodedData, setDecodedData] = useState<{
    inviteCode: string
    timestamp: number
  } | null>(null)

  useEffect(() => {
    if (canvasId) {
      const decoded = decodeCanvasId(decodeURIComponent(canvasId))
      if (decoded) {
        setDecodedData(decoded)
        setIsValid(true)
        console.log("Decoded Canvas Data:", decoded)
      } else {
        setIsValid(false)
        toast.error("Invalid Canvas URL")
      }
    }
  }, [canvasId])

  if (isValid === null) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isValid) {
    return (
      <div className="flex items-center justify-center min-h-screen flex-col gap-4">
        <h1 className="text-2xl font-bold">Invalid Canvas URL</h1>
        <p className="text-muted-foreground">
          The link you followed is broken or expired.
        </p>
      </div>
    )
  }

  return (
    <div className="w-screen h-screen overflow-hidden">
      <CanvasBoard roomId={decodedData?.inviteCode || ""} />
    </div>
  )
}
