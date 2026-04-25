"use client"

import {
  LayoutGrid,
  Settings,
  PlusCircle,
  Layers,
  ChevronLeft,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/useAuthStore"
import { CreateRoomDialog } from "@/components/create-room-dialog"

const menuItems = [
  {
    title: "My Dashboard",
    icon: LayoutGrid,
    href: "/dashboard",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/settings",
  },
]

export function AppSidebar() {
  const { user } = useAuthStore()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Layers className="w-5 h-5 text-primary" />
            </div>
            <span className="text-lg font-semibold text-sidebar-foreground">
              Canvas
            </span>
          </div>
          <SidebarTrigger className="-mr-2">
            <ChevronLeft className="w-4 h-4" />
          </SidebarTrigger>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* User Profile */}
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="flex items-center gap-3 px-6 py-4">
              <Avatar className="w-10 h-10">
                <AvatarImage src={user?.avatarUrl} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {user?.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-sidebar-foreground">
                  {user?.name || "Guest"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {user?.email || "No email"}
                </span>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.href}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Create Button */}
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="px-4">
              <CreateRoomDialog />
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground text-center">
          © 2025 Canvil
        </p>
      </SidebarFooter>
    </Sidebar>
  )
}
