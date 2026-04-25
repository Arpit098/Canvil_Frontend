"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import {
  Stage,
  Layer,
  Rect,
  Circle,
  Line,
  Arrow,
  Text,
  Transformer,
} from "react-konva"
import { Loader2 } from "lucide-react"
import { ResultToolbar, Tool } from "./ResultToolbar"
import { CanvasHeader } from "./CanvasHeader"
import { v4 as uuidv4 } from "uuid"

interface CanvasBoardProps {
  roomId: string
  socket?: any
}

interface Shape {
  id: string
  type: Tool
  x: number
  y: number
  width?: number
  height?: number
  radius?: number
  points?: number[]
  text?: string
  fill: string
  stroke?: string
  strokeWidth?: number
  rotation?: number
  scaleX?: number
  scaleY?: number
  fontSize?: number
}

export default function CanvasBoard({ roomId }: CanvasBoardProps) {
  const [stageSize, setStageSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })
  const containerRef = useRef<HTMLDivElement>(null)

  // State
  const [tool, setTool] = useState<Tool>("select")
  const [color, setColor] = useState("#000000")
  const [shapes, setShapes] = useState<Shape[]>([])
  const [history, setHistory] = useState<Shape[][]>([])
  const [future, setFuture] = useState<Shape[][]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)

  // Refs
  const isDrawingRef = useRef(false)
  const currentShapeIdRef = useRef<string | null>(null)
  const stageRef = useRef<any>(null)
  const transformerRef = useRef<any>(null)

  // Initialization
  useEffect(() => {
    const handleResize = () => {
      setStageSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // History Management
  const addToHistory = useCallback(() => {
    const newHistory = [...history, shapes]
    if (newHistory.length > 50) newHistory.shift() // Limit history
    setHistory(newHistory)
    setFuture([])
  }, [history, shapes])

  const handleUndo = () => {
    if (history.length === 0) return
    const previous = history[history.length - 1]
    const newHistory = history.slice(0, history.length - 1)
    setFuture([shapes, ...future])
    setShapes(previous)
    setHistory(newHistory)
    setSelectedId(null)
  }

  const handleRedo = () => {
    if (future.length === 0) return
    const next = future[0]
    const newFuture = future.slice(1)
    setHistory([...history, shapes])
    setShapes(next)
    setFuture(newFuture)
    setSelectedId(null)
  }

  // Drawing Handlers
  const handleMouseDown = (e: any) => {
    // If clicking on an empty area, deselect
    const clickedOnEmpty = e.target === e.target.getStage()
    if (clickedOnEmpty) {
      setSelectedId(null)
    }

    if (tool === "select") {
      // Logic handled by onClick on shapes
      return
    }

    // Start Drawing
    isDrawingRef.current = true
    setIsDrawing(true)
    const pos = e.target.getStage().getPointerPosition()
    const id = uuidv4()
    currentShapeIdRef.current = id

    // Create Initial Shape
    let newShape: Shape | null = null

    if (tool === "pencil") {
      newShape = {
        id,
        type: "pencil",
        x: 0,
        y: 0,
        points: [pos.x, pos.y],
        fill: color,
        stroke: color,
        strokeWidth: 3,
      }
    } else if (tool === "rect") {
      newShape = {
        id,
        type: "rect",
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0,
        fill: color,
      }
    } else if (tool === "circle") {
      newShape = {
        id,
        type: "circle",
        x: pos.x,
        y: pos.y,
        radius: 0,
        fill: color,
      }
    } else if (tool === "arrow") {
      newShape = {
        id,
        type: "arrow",
        x: 0,
        y: 0,
        points: [pos.x, pos.y, pos.x, pos.y],
        fill: color,
        stroke: color,
        strokeWidth: 3,
      }
    } else if (tool === "text") {
      // For text, just add it immediately (click to add)
      newShape = {
        id,
        type: "text",
        x: pos.x,
        y: pos.y,
        text: "Change Text",
        fill: color,
        fontSize: 20,
      }
      addToHistory() // Add history before changing state
      setShapes([...shapes, newShape])
      setSelectedId(id) // Select to edit
      isDrawingRef.current = false // Don't drag text creation
      setIsDrawing(false)
      return
    }

    if (newShape) {
      addToHistory() // Save state BEFORE starting new shape
      setShapes([...shapes, newShape])
    }
  }

  const handleMouseMove = (e: any) => {
    if (!isDrawingRef.current || !currentShapeIdRef.current) return

    const stage = e.target.getStage()
    const pos = stage.getPointerPosition()

    const shapesCopy = [...shapes]
    const index = shapesCopy.findIndex(
      (s) => s.id === currentShapeIdRef.current
    )
    if (index === -1) return

    const shape = shapesCopy[index]

    if (tool === "pencil") {
      shape.points = shape.points
        ? [...shape.points, pos.x, pos.y]
        : [pos.x, pos.y]
    } else if (tool === "rect") {
      shape.width = pos.x - shape.x
      shape.height = pos.y - shape.y
    } else if (tool === "circle") {
      const dx = pos.x - shape.x
      const dy = pos.y - shape.y
      shape.radius = Math.sqrt(dx * dx + dy * dy)
    } else if (tool === "arrow") {
      const points = shape.points || []
      // Update end point (last 2 coords)
      const newPoints = [points[0], points[1], pos.x, pos.y]
      shape.points = newPoints
    }

    setShapes(shapesCopy)
  }

  const handleMouseUp = () => {
    isDrawingRef.current = false
    setIsDrawing(false)
    currentShapeIdRef.current = null
  }

  // Selection & Transformation
  const handleSelect = (id: string) => {
    if (tool === "eraser") {
      addToHistory()
      setShapes(shapes.filter((s) => s.id !== id))
      return
    }
    if (tool === "select") {
      setSelectedId(id)
    }
  }

  // Update Transformer when selection changes
  useEffect(() => {
    if (selectedId && transformerRef.current && stageRef.current) {
      const node = stageRef.current.findOne("#" + selectedId)
      if (node) {
        transformerRef.current.nodes([node])
        transformerRef.current.getLayer().batchDraw()
      }
    }
  }, [selectedId, shapes])

  // Handle Text Editing (Double Click)
  const handleTextDblClick = (e: any, id: string, currentText: string) => {
    if (tool !== "select") return

    // Hide Text Node
    const textNode = e.target
    textNode.hide()

    // Create Textarea over canvas
    const textPosition = textNode.absolutePosition()
    const stageBox = stageRef.current.container().getBoundingClientRect()

    const areaPosition = {
      x: stageBox.left + textPosition.x,
      y: stageBox.top + textPosition.y,
    }

    const textarea = document.createElement("textarea")
    document.body.appendChild(textarea)

    textarea.value = currentText
    textarea.style.position = "absolute"
    textarea.style.top = areaPosition.y + "px"
    textarea.style.left = areaPosition.x + "px"
    textarea.style.width = textNode.width() - textNode.padding() * 2 + "px"
    textarea.style.height =
      textNode.height() - textNode.padding() * 2 + 5 + "px"
    textarea.style.fontSize = textNode.fontSize() + "px"
    textarea.style.border = "none"
    textarea.style.padding = "0px"
    textarea.style.margin = "0px"
    textarea.style.overflow = "hidden"
    textarea.style.background = "none"
    textarea.style.outline = "none"
    textarea.style.resize = "none"
    textarea.style.lineHeight = textNode.lineHeight()
    textarea.style.fontFamily = textNode.fontFamily()
    textarea.style.transformOrigin = "left top"
    textarea.style.textAlign = textNode.align()
    textarea.style.color = textNode.fill()

    // Rotation logic omitted for simplicity, but can be added

    textarea.focus()

    const removeTextarea = () => {
      addToHistory()
      const newText = textarea.value
      setShapes((prev) =>
        prev.map((s) => (s.id === id ? { ...s, text: newText } : s))
      )
      textNode.show()
      document.body.removeChild(textarea)
    }

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        removeTextarea()
      }
    })

    textarea.addEventListener("blur", removeTextarea)
  }

  if (!stageSize.width) return <Loader2 className="animate-spin" />

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-slate-50 overflow-hidden relative"
    >
      <CanvasHeader
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={history.length > 0}
        canRedo={future.length > 0}
      />

      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      >
        <Layer>
          {shapes.map((shape) => {
            const commonProps = {
              key: shape.id,
              id: shape.id,
              fill: shape.fill,
              stroke: shape.stroke || shape.fill,
              strokeWidth: shape.strokeWidth || 2,
              draggable: tool === "select",
              onClick: () => handleSelect(shape.id),
              onTap: () => handleSelect(shape.id),
              onDragEnd: (e: any) => {
                // Update position in state for history
                addToHistory()
                setShapes((prev) =>
                  prev.map((s) =>
                    s.id === shape.id
                      ? { ...s, x: e.target.x(), y: e.target.y() }
                      : s
                  )
                )
              },
              onTransformEnd: (e: any) => {
                // Update transform props in state
                addToHistory()
                const node = e.target
                setShapes((prev) =>
                  prev.map((s) =>
                    s.id === shape.id
                      ? {
                          ...s,
                          x: node.x(),
                          y: node.y(),
                          rotation: node.rotation(),
                          scaleX: node.scaleX(),
                          scaleY: node.scaleY(),
                        }
                      : s
                  )
                )
                // Reset scale on node to avoid compounding
                node.scaleX(1)
                node.scaleY(1)
              },
            }

            if (shape.type === "pencil" && shape.points) {
              return (
                <Line
                  {...commonProps}
                  points={shape.points}
                  tension={0.5}
                  lineCap="round"
                  lineJoin="round"
                />
              )
            }
            if (shape.type === "rect") {
              return (
                <Rect
                  {...commonProps}
                  x={shape.x}
                  y={shape.y}
                  width={shape.width}
                  height={shape.height}
                  cornerRadius={4}
                />
              )
            }
            if (shape.type === "circle") {
              return (
                <Circle
                  {...commonProps}
                  x={shape.x}
                  y={shape.y}
                  radius={shape.radius}
                />
              )
            }
            if (shape.type === "arrow" && shape.points) {
              return (
                <Arrow
                  {...commonProps}
                  points={shape.points}
                  pointerLength={10}
                  pointerWidth={10}
                />
              )
            }
            if (shape.type === "text") {
              return (
                <Text
                  {...commonProps}
                  x={shape.x}
                  y={shape.y}
                  text={shape.text || "Text"}
                  fontSize={shape.fontSize}
                  onDblClick={(e) =>
                    handleTextDblClick(e, shape.id, shape.text || "")
                  }
                />
              )
            }
            return null
          })}

          {selectedId && tool === "select" && (
            <Transformer
              ref={transformerRef}
              boundBoxFunc={(oldBox, newBox) => {
                // Start minimum size check
                if (newBox.width < 5 || newBox.height < 5) {
                  return oldBox
                }
                return newBox
              }}
            />
          )}
        </Layer>
      </Stage>

      <ResultToolbar
        activeTool={tool}
        onToolChange={setTool}
        activeColor={color}
        onColorChange={setColor}
      />
    </div>
  )
}
