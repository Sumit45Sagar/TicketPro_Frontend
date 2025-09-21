// Authentication utilities and API functions
export interface User {
  id: string
  name: string
  email: string
  role: "customer" | "agent" | "supervisor" | "admin"
  assignedQueues?: string[]
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  phone?: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4003"

export async function login(credentials: LoginCredentials): Promise<{ accessToken: string }> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Login failed")
  }

  return response.json()
}

export async function register(data: RegisterData): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Registration failed")
  }

  return response.json()
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("accessToken")
}

export function setStoredToken(token: string): void {
  if (typeof window === "undefined") return
  localStorage.setItem("accessToken", token)
}

export function removeStoredToken(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem("accessToken")
}

export function decodeToken(token: string): User | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]))
    return {
      id: payload.id,
      name: payload.name,
      email: payload.email,
      role: payload.role,
    }
  } catch {
    return null
  }
}

export function getCurrentUser(): User | null {
  const token = getStoredToken()
  if (!token) return null
  return decodeToken(token)
}
