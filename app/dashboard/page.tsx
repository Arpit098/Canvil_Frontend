import { DashboardHeader } from "@/components/dashboard-header"
import { CanvasRoomGrid } from "@/components/canvas-room-grid"
import { JoinRoomSection } from "@/components/join-room-section"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"

export default function DashboardPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset className="flex-1">
          <div className="flex flex-col gap-6 p-6 md:p-8">
            <DashboardHeader />
            <JoinRoomSection />
            <CanvasRoomGrid />
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
