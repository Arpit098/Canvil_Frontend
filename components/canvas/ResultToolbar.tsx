"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  MousePointer2,
  Pencil,
  Square,
  Circle as CircleIcon,
  ArrowRight,
  Type,
  Eraser,
  Palette,
} from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export type Tool =
  | "select"
  | "pencil"
  | "rect"
  | "circle"
  | "arrow"
  | "text"
  | "eraser"

interface ResultToolbarProps {
  activeTool: Tool
  onToolChange: (tool: Tool) => void
  activeColor: string
  onColorChange: (color: string) => void
}

const colors = [
  "#000000",
  "#ef4444",
  "#22c55e",
  "#3b82f6",
  "#eab308",
  "#a855f7",
  "#ec4899",
  "#ffffff",
]

export function ResultToolbar({
  activeTool,
  onToolChange,
  activeColor,
  onColorChange,
}: ResultToolbarProps) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/90 backdrop-blur shadow-lg border rounded-full px-4 py-2 flex items-center gap-2">
        <Button
          variant={activeTool === "select" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("select")}
        >
          <MousePointer2 className="w-4 h-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        <Button
          variant={activeTool === "pencil" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("pencil")}
        >
          <Pencil className="w-4 h-4" />
        </Button>

        <Button
          variant={activeTool === "eraser" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("eraser")}
        >
          <Eraser className="w-4 h-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        <Button
          variant={activeTool === "rect" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("rect")}
        >
          <Square className="w-4 h-4" />
        </Button>

        <Button
          variant={activeTool === "circle" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("circle")}
        >
          <CircleIcon className="w-4 h-4" />
        </Button>

        <Button
          variant={activeTool === "arrow" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("arrow")}
        >
          <ArrowRight className="w-4 h-4" />
        </Button>

        <Button
          variant={activeTool === "text" ? "secondary" : "ghost"}
          size="icon"
          className="rounded-full w-10 h-10"
          onClick={() => onToolChange("text")}
        >
          <Type className="w-4 h-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full w-10 h-10 p-0 overflow-hidden border-2 border-transparent hover:border-border"
            >
              <div
                className="w-full h-full"
                style={{ backgroundColor: activeColor }}
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-40 grid grid-cols-4 gap-2">
            {colors.map((color) => (
              <button
                key={color}
                className="w-8 h-8 rounded-full border border-border shadow-sm hover:scale-110 transition-transform"
                style={{ backgroundColor: color }}
                onClick={() => onColorChange(color)}
              />
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
