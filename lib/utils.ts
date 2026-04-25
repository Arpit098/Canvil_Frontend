import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function encodeCanvasId(inviteCode: string, createdAt: string): string {
  if (!inviteCode || !createdAt) return ""
  const timestamp = new Date(createdAt).getTime()
  const payload = `${inviteCode}|${timestamp}`
  try {
    return btoa(payload)
  } catch (e) {
    console.error("Failed to encode canvas ID", e)
    return ""
  }
}

export function decodeCanvasId(
  canvasId: string
): { inviteCode: string; timestamp: number } | null {
  try {
    const payload = atob(canvasId)
    const [inviteCode, timestampStr] = payload.split("|")
    const timestamp = parseInt(timestampStr, 10)

    if (!inviteCode || isNaN(timestamp)) return null

    return { inviteCode, timestamp }
  } catch (error) {
    console.error("Failed to decode canvas ID", error)
    return null
  }
}
