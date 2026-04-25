"use client"
import { useRouter } from "next/navigation"

export const useSignOut = () => {
  const router = useRouter()

  const signOut = () => {
    removeTokensAndUserData()
    router.push("/")
  }

  return signOut
}

export const storeTokens = (response: any) => {
  if (response.refreshToken && response.accessToken) {
    sessionStorage.setItem("refresh_token", response.refreshToken)
    sessionStorage.setItem("access_token", response.accessToken)
  } else {
    console.error("Invalid token response:", response)
    throw new Error("Invalid tokens received from server")
  }
}

export const removeTokensAndUserData = () => {
  sessionStorage.removeItem("refresh_token")
  sessionStorage.removeItem("access_token")
}

export const getTokens = () => {
  const refreshToken = sessionStorage.getItem("refresh_token")
  const accessToken = sessionStorage.getItem("access_token")

  return { refreshToken, accessToken }
}
