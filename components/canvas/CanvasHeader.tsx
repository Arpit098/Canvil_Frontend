"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Undo2, Redo2, MousePointer2, Home, Save } from "lucide-react"
import Link from "next/link"

interface CanvasHeaderProps {
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
}

export function CanvasHeader({
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: CanvasHeaderProps) {
  return (
    <div className="absolute top-4 left-4 right-4 z-50 flex items-center justify-between pointer-events-none">
      <div className="bg-white/90 backdrop-blur shadow-sm border rounded-lg p-1.5 flex items-center gap-1 pointer-events-auto">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Home className="w-4 h-4" />
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-4 mx-1" />
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onUndo}
          disabled={!canUndo}
        >
          <Undo2 className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onRedo}
          disabled={!canRedo}
        >
          <Redo2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
