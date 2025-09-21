// WebSocket utilities for real-time communication
import { getStoredToken } from "./auth"

export interface WebSocketMessage {
  type: "ticket_update" | "new_message" | "status_change" | "assignment_change" | "notification"
  data: any
  timestamp: string
}

export class TicketingWebSocket {
  private ws: WebSocket | null = null
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 1000
  private listeners: Map<string, Set<(data: any) => void>> = new Map()
  private isConnecting = false

  constructor(private url = "ws://localhost:4003") {}

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        resolve()
        return
      }

      if (this.isConnecting) {
        return
      }

      this.isConnecting = true
      const token = getStoredToken()

      if (!token) {
        reject(new Error("No authentication token available"))
        return
      }

      try {
        this.ws = new WebSocket(`${this.url}?token=${token}`)

        this.ws.onopen = () => {
          console.log("WebSocket connected")
          this.isConnecting = false
          this.reconnectAttempts = 0
          resolve()
        }

        this.ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data)
            this.handleMessage(message)
          } catch (error) {
            console.error("Failed to parse WebSocket message:", error)
          }
        }

        this.ws.onclose = (event) => {
          console.log("WebSocket disconnected:", event.code, event.reason)
          this.isConnecting = false
          this.ws = null

          if (!event.wasClean && this.reconnectAttempts < this.maxReconnectAttempts) {
            this.scheduleReconnect()
          }
        }

        this.ws.onerror = (error) => {
          console.error("WebSocket error:", error)
          this.isConnecting = false
          reject(error)
        }
      } catch (error) {
        this.isConnecting = false
        reject(error)
      }
    })
  }

  private scheduleReconnect() {
    this.reconnectAttempts++
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)

    console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`)

    setTimeout(() => {
      this.connect().catch((error) => {
        console.error("Reconnection failed:", error)
      })
    }, delay)
  }

  private handleMessage(message: WebSocketMessage) {
    const listeners = this.listeners.get(message.type)
    if (listeners) {
      listeners.forEach((listener) => {
        try {
          listener(message.data)
        } catch (error) {
          console.error("Error in WebSocket message listener:", error)
        }
      })
    }

    // Also trigger generic listeners
    const genericListeners = this.listeners.get("*")
    if (genericListeners) {
      genericListeners.forEach((listener) => {
        try {
          listener(message)
        } catch (error) {
          console.error("Error in generic WebSocket listener:", error)
        }
      })
    }
  }

  subscribe(eventType: string, listener: (data: any) => void) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set())
    }
    this.listeners.get(eventType)!.add(listener)

    // Return unsubscribe function
    return () => {
      const listeners = this.listeners.get(eventType)
      if (listeners) {
        listeners.delete(listener)
        if (listeners.size === 0) {
          this.listeners.delete(eventType)
        }
      }
    }
  }

  send(message: Partial<WebSocketMessage>) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(
        JSON.stringify({
          ...message,
          timestamp: new Date().toISOString(),
        }),
      )
    } else {
      console.warn("WebSocket is not connected")
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close(1000, "Client disconnect")
      this.ws = null
    }
    this.listeners.clear()
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }
}

// Global WebSocket instance
let wsInstance: TicketingWebSocket | null = null

export function getWebSocketInstance(): TicketingWebSocket {
  if (!wsInstance) {
    wsInstance = new TicketingWebSocket()
  }
  return wsInstance
}

export function useWebSocket() {
  return getWebSocketInstance()
}
