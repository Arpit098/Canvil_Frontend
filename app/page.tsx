"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Layers } from "lucide-react"
import { GoogleLoginButton } from "@/components/auth/GoogleLoginButton"
export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Subtle gradient orbs in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 canvas-gradient opacity-30 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 canvas-gradient opacity-20 blur-3xl rounded-full transform -translate-x-1/2 translate-y-1/2" />
      </div>

      <Card className="w-full max-w-md relative z-10">
        <CardContent className="pt-12 pb-12 px-8">
          <div className="flex flex-col items-center gap-8">
            {/* App Logo */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-xl canvas-gradient flex items-center justify-center shadow-sm">
                <Layers className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-semibold text-foreground">
                  Canvas Collaboration
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Sign in to your workspace
                </p>
              </div>
            </div>

            {/* Google Sign In Button */}
            <GoogleLoginButton />

            <p className="text-xs text-center text-muted-foreground">
              By signing in, you agree to our Terms of Service and Privacy
              Policy
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
