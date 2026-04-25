"use client"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowRight, Loader2, Users, Copy, Check } from "lucide-react"
import { useRoomStore } from "@/store/useRoomStore"
import { useEffect, useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { encodeCanvasId } from "@/lib/utils"

export function CanvasRoomGrid() {
  const { rooms, isLoading, fetchRooms } = useRoomStore()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    fetchRooms()
  }, [fetchRooms])

  const handleCopyInvite = (code: string, roomId: string) => {
    navigator.clipboard.writeText(code)
    toast.success("Invite code copied to clipboard")
    setCopiedId(roomId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  if (isLoading && rooms.length === 0) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Your Canvas Rooms
        </h2>
        <Badge variant="outline" className="px-3 py-1">
          {rooms.length} {rooms.length === 1 ? "Room" : "Rooms"}
        </Badge>
      </div>

      {rooms.length === 0 ? (
        <Card className="border-dashed border-2 bg-muted/50">
          <CardContent className="flex flex-col items-center justify-center h-64 gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center border shadow-sm">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-lg">No rooms yet</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Create your first room to start collaborating with your team in
                real-time.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <Card
              key={room._id}
              className="group relative overflow-hidden border-muted-foreground/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/50"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-16 translate-x-16 group-hover:bg-primary/10 transition-colors" />

              <CardHeader className="relative z-10 pb-3">
                <CardTitle
                  className="text-xl font-bold truncate pr-2"
                  title={room.name}
                >
                  {room.name}
                </CardTitle>
                <p className="text-xs text-muted-foreground font-medium">
                  Created {new Date(room.createdAt).toLocaleDateString()}
                </p>
              </CardHeader>

              <CardContent className="relative z-10 pb-4 space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg border border-border/50 backdrop-blur-sm group-hover:bg-muted/80 transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Invite Code
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 hover:bg-background shadow-none"
                      onClick={(e) => {
                        e.preventDefault()
                        handleCopyInvite(room.inviteCode, room._id)
                      }}
                    >
                      {copiedId === room._id ? (
                        <Check className="w-3 h-3 text-green-500" />
                      ) : (
                        <Copy className="w-3 h-3 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tracking-widest text-primary/90">
                    {room.inviteCode}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-medium">
                      Team Members
                    </span>
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      {room.collaborators?.length || 0}
                    </span>
                  </div>
                  <div className="flex -space-x-2 pl-1 py-1">
                    {room.collaborators && room.collaborators.length > 0 ? (
                      room.collaborators
                        .slice(0, 5)
                        .map((collaborator, index) => (
                          <Avatar
                            key={index}
                            className="w-8 h-8 border-2 border-background ring-2 ring-transparent group-hover:ring-background transition-all hover:scale-110 hover:z-20"
                          >
                            <AvatarImage
                              src={collaborator.avatarUrl}
                              alt={collaborator.name}
                            />
                            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/5 text-primary text-[10px] font-bold">
                              {collaborator.name?.charAt(0) || "U"}
                            </AvatarFallback>
                          </Avatar>
                        ))
                    ) : (
                      <span className="text-xs text-muted-foreground italic pl-1">
                        No members yet
                      </span>
                    )}

                    {room.collaborators && room.collaborators.length > 5 && (
                      <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center font-bold text-[10px] text-muted-foreground">
                        +{room.collaborators.length - 5}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="relative z-10 pt-2 pb-5">
                <Link
                  href={`/canvas/${encodeCanvasId(
                    room.inviteCode,
                    room.createdAt
                  )}`}
                  className="w-full"
                >
                  <Button
                    className="w-full gap-2 shadow-sm font-semibold h-11 group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                    variant="outline"
                  >
                    Open Canvas
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
