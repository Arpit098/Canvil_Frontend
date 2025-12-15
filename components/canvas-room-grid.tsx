import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowRight } from "lucide-react"

const mockRooms = [
  {
    id: 1,
    name: "SDE-2 Project Whiteboard",
    collaborators: [
      { name: "Alice Johnson", initials: "AJ", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Bob Smith", initials: "BS", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Carol White", initials: "CW", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "David Lee", initials: "DL", avatar: "/placeholder.svg?height=32&width=32" },
    ],
  },
  {
    id: 2,
    name: "Marketing Campaign Ideas",
    collaborators: [
      { name: "Emma Davis", initials: "ED", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Frank Miller", initials: "FM", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Grace Wilson", initials: "GW", avatar: "/placeholder.svg?height=32&width=32" },
    ],
  },
  {
    id: 3,
    name: "Product Design Sprint",
    collaborators: [
      { name: "Henry Brown", initials: "HB", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Iris Taylor", initials: "IT", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Jack Martin", initials: "JM", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Kate Anderson", initials: "KA", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Liam Thomas", initials: "LT", avatar: "/placeholder.svg?height=32&width=32" },
    ],
  },
  {
    id: 4,
    name: "Engineering Architecture",
    collaborators: [
      { name: "Mia Jackson", initials: "MJ", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Noah Garcia", initials: "NG", avatar: "/placeholder.svg?height=32&width=32" },
    ],
  },
]

export function CanvasRoomGrid() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-foreground">Your Canvas Rooms</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockRooms.map((room) => (
          <Card
            key={room.id}
            className="hover:shadow-lg transition-all hover:border-primary/30 hover:scale-105 relative overflow-hidden group"
          >
            {/* Subtle gradient that appears on hover */}
            <div className="absolute inset-0 canvas-gradient-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative z-10">
              <CardTitle className="text-lg text-balance">{room.name}</CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="flex flex-col gap-2">
                <p className="text-sm text-muted-foreground">Collaborators</p>
                <div className="flex -space-x-2">
                  {room.collaborators.slice(0, 5).map((collaborator, index) => (
                    <Avatar
                      key={index}
                      className="w-8 h-8 border-2 border-background hover:z-10 transition-transform hover:scale-110"
                    >
                      <AvatarImage src={collaborator.avatar || "/placeholder.svg"} alt={collaborator.name} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {collaborator.initials}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {room.collaborators.length > 5 && (
                    <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">+{room.collaborators.length - 5}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="relative z-10">
              <Button className="w-full gap-2" variant="default">
                Open Canvas
                <ArrowRight className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
