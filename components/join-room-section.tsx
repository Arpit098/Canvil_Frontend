"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Link2 } from "lucide-react"

export function JoinRoomSection() {
  const [inviteCode, setInviteCode] = useState("")

  const handleJoin = () => {
    if (inviteCode.trim()) {
      console.log("Joining room with code:", inviteCode)
      // Handle join logic here
    }
  }

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 relative overflow-hidden">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-32 h-32 canvas-gradient opacity-20 blur-2xl rounded-full" />
      <CardContent className="pt-6 relative z-10">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Link2 className="w-5 h-5 text-primary" />
              Join with Invite Code
            </h3>
            <p className="text-sm text-muted-foreground">Enter a room code to join an existing collaboration space</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="Enter invite code..."
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleJoin()}
              className="flex-1"
            />
            <Button onClick={handleJoin} className="gap-2 sm:w-auto">
              <Link2 className="w-4 h-4" />
              Join Room
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
