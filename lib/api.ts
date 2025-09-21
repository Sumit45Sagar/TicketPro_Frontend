// API utilities for making authenticated requests
import { getStoredToken } from "./auth"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4003"

export interface Ticket {
  id: string
  userId: string
  queueId: string
  assigneeId: string | null
  subject: string
  description: string
  status: "open" | "in-progress" | "closed"
  priority: string
  createdAt: string
  dueDate: string
  slaBreached: boolean
  messages: Message[]
  activityLog: ActivityLogEntry[]
  bpfStages: BpfStage[]
}

export interface Message {
  id: string
  content: string
  senderId: string
  senderRole: string
  timestamp: string
}

export interface ActivityLogEntry {
  type: string
  description: string
  timestamp: string
}

export interface BpfStage {
  id: string
  name: string
  status: string
  completedAt?: string
}

export interface Queue {
  id: string
  name: string
  description: string
  agents: string[]
  sla: {
    resolutionTimeHours: number
  }
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: "customer" | "agent" | "supervisor" | "admin"
  assignedQueues?: string[]
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken()
  const url = `${API_BASE_URL}${endpoint}`

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  return response.json()
}

export const ticketApi = {
  getAll: (): Promise<Ticket[]> => apiRequest("/tickets"),
  getById: (id: string): Promise<Ticket> => apiRequest(`/tickets/${id}`),
  create: (data: {
    subject: string
    description: string
    priority: string
    queueId: string
  }): Promise<Ticket> =>
    apiRequest("/tickets", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<Ticket>): Promise<Ticket> =>
    apiRequest(`/tickets/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  assign: (id: string): Promise<Ticket> =>
    apiRequest(`/tickets/${id}/assign`, {
      method: "POST",
    }),
  addMessage: (id: string, content: string): Promise<Message> =>
    apiRequest(`/tickets/${id}/messages`, {
      method: "POST",
      body: JSON.stringify({ content }),
    }),
}

export const userApi = {
  getAll: (): Promise<User[]> => apiRequest("/users"),
  create: (data: {
    name: string
    email: string
    phone?: string
    role: "customer" | "agent" | "supervisor" | "admin"
    password: string
    assignedQueues?: string[]
  }): Promise<User> =>
    apiRequest("/users", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<User>): Promise<User> =>
    apiRequest(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string): Promise<void> =>
    apiRequest(`/users/${id}`, {
      method: "DELETE",
    }),
}

export const queueApi = {
  getAll: (): Promise<Queue[]> => apiRequest("/queues"),
  create: (data: { name: string; description: string; slaHours: number }): Promise<Queue> =>
    apiRequest("/queues", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  assignAgent: (queueId: string, agentId: string): Promise<void> =>
    apiRequest(`/queues/${queueId}/assign-agent`, {
      method: "POST",
      body: JSON.stringify({ agentId }),
    }),
}
