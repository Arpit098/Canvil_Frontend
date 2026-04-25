import api from "./axios-instance"

// Helper to extract error message
const getErrorMessage = (error: any): string => {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    "Something went wrong"
  )
}

export const postApi = async <T>(endpoint: string, data = {}): Promise<T> => {
  try {
    const response = await api.post<T>(endpoint, data)
    return response.data
  } catch (error) {
    throw error // Let the component handle it, or throw a standardized error if preferred
  }
}

export const getApi = async <T>(endpoint: string): Promise<T> => {
  try {
    const response = await api.get<T>(endpoint)
    return response.data
  } catch (error) {
    throw error
  }
}

export const patchApi = async <T>(endpoint: string, data = {}): Promise<T> => {
  try {
    const response = await api.patch<T>(endpoint, data)
    return response.data
  } catch (error) {
    throw error
  }
}

export const deleteApi = async (endpoint: string): Promise<void> => {
  try {
    await api.delete(endpoint)
  } catch (error) {
    throw error
  }
}
