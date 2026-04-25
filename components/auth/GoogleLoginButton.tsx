import { GoogleLogin } from "@react-oauth/google"
import { postApi } from "@/axios/axios-client"
import { useAuthStore } from "@/store/useAuthStore"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface GoogleAuthResponse {
  accessToken: string
  refreshToken: string
  name: string
  avatarUrl: string
  email: string
}

export const GoogleLoginButton = () => {
  const login = useAuthStore((state) => state.login)
  const router = useRouter()

  const handleSuccess = async (credentialResponse: any) => {
    try {
      const { credential } = credentialResponse
      if (!credential) {
        throw new Error("No credential received from Google")
      }

      // Send ID Token to backend to verify and get app tokens
      const data = await postApi<GoogleAuthResponse>("/auth/google", {
        token: credential,
      })

      login({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        user: {
          name: data.name,
          email: data.email,
          avatarUrl: data.avatarUrl,
        },
      })

      toast.success("Successfully logged in with Google")
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Google login failed", error)
      toast.error(
        error.response?.data?.message || "Failed to login with Google"
      )
    }
  }

  return (
    <div className="w-full flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => {
          console.error("Google Login Failed")
          toast.error("Google Login Failed")
        }}
        theme="outline"
        size="large"
        width="100%"
        shape="rectangular"
      />
    </div>
  )
}
