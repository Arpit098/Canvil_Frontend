import { create } from "zustand"
import { getApi, postApi } from "@/axios/axios-client"

export interface Collaborator {
  userId: string
  name: string
  avatarUrl?: string
}

export interface Room {
  _id: string
  name: string
  inviteCode: string
  admin: string
  collaborators: Collaborator[]
  createdAt: string
}

interface RoomState {
  rooms: Room[]
  isLoading: boolean
  fetchRooms: () => Promise<void>
  createRoom: (name: string) => Promise<void>
  joinRoom: (inviteCode: string) => Promise<void>
}

export const useRoomStore = create<RoomState>((set, get) => ({
  rooms: [],
  isLoading: false,

  fetchRooms: async () => {
    set({ isLoading: true })
    try {
      const data = await getApi<Room[]>("/rooms")
      set({ rooms: data })
    } catch (error) {
      console.error("Failed to fetch rooms", error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  createRoom: async (name: string) => {
    try {
      const newRoom = await postApi<Room>("/rooms", { name })
      set((state) => ({
        rooms: [...state.rooms, newRoom],
      }))
    } catch (error) {
      console.error("Failed to create room", error)
      throw error
    }
  },

  joinRoom: async (inviteCode: string) => {
    try {
      await getApi(`/rooms/invite/${inviteCode}`)
      const joinedRoom = await postApi<Room>("/rooms/join", { inviteCode })

      set((state) => ({
        rooms: [...state.rooms, joinedRoom],
      }))

      return
    } catch (error) {
      console.error("Failed to join room", error)
      throw error
    }
  },
}))
