import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

interface User {
  name: string
  email: string
  avatarUrl: string
}

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  login: (data: {
    user: User
    accessToken: string
    refreshToken: string
  }) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      login: (data) => {
        // Sync with sessionStorage for axios compatibility
        sessionStorage.setItem("access_token", data.accessToken)
        sessionStorage.setItem("refresh_token", data.refreshToken)

        set({
          user: data.user,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          isAuthenticated: true,
        })
      },
      logout: () => {
        sessionStorage.removeItem("access_token")
        sessionStorage.removeItem("refresh_token")

        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        })
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage), // Persist auth state to localStorage (user data) while tokens are also in sessionStorage
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }), // Only persist user info, let tokens be managed via sessionStorage for security or re-hydration
    }
  )
)
