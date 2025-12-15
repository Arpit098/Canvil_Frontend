import { ThemeToggle } from "./theme-toggle"

export function DashboardHeader() {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold text-foreground text-balance">Your Collaboration Hub</h1>
        <p className="text-muted-foreground">Manage and collaborate on your canvas projects</p>
      </div>
      <ThemeToggle />
    </div>
  )
}
