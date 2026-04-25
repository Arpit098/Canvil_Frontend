"use client"

import { GoogleOAuthProvider } from "@react-oauth/google"
import { ReactNode } from "react"

export const GoogleAuthProviderWrapper = ({
  children,
  clientId,
}: {
  children: ReactNode
  clientId?: string
}) => {
  let finalClientId = clientId || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""

  // Clean up: remove quotes if present and extra whitespace
  finalClientId = finalClientId.replace(/['"]/g, "").trim()

  if (!finalClientId) {
    console.warn("Google Client ID is missing. Google Login will not work.")
    return <>{children}</>
  }

  console.log("Initializing Google OAuth with Client ID:", finalClientId)

  return (
    <GoogleOAuthProvider clientId={finalClientId}>
      {children}
    </GoogleOAuthProvider>
  )
}
