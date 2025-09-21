"use client"

import { useState, useEffect } from "react"
import { useWebSocket } from "@/lib/websocket"
import { ticketApi, type Ticket } from "@/lib/api"

export function useRealtimeTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const ws = useWebSocket()

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await ticketApi.getAll()
        setTickets(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch tickets")
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [])

  useEffect(() => {
    // Connect to WebSocket
    ws.connect().catch((error) => {
      console.error("Failed to connect to WebSocket:", error)
    })

    // Subscribe to real-time updates
    const unsubscribeTicketUpdate = ws.subscribe("ticket_update", (data) => {
      setTickets((prev) =>
        prev.map((ticket) => (ticket.id === data.ticketId ? { ...ticket, ...data.updates } : ticket)),
      )
    })

    const unsubscribeNewMessage = ws.subscribe("new_message", (data) => {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === data.ticketId
            ? {
                ...ticket,
                messages: [...ticket.messages, data.message],
              }
            : ticket,
        ),
      )
    })

    const unsubscribeStatusChange = ws.subscribe("status_change", (data) => {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === data.ticketId
            ? {
                ...ticket,
                status: data.newStatus,
                activityLog: [...ticket.activityLog, data.activityEntry],
              }
            : ticket,
        ),
      )
    })

    const unsubscribeAssignmentChange = ws.subscribe("assignment_change", (data) => {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === data.ticketId
            ? {
                ...ticket,
                assigneeId: data.assigneeId,
                status: data.newStatus || ticket.status,
                activityLog: [...ticket.activityLog, data.activityEntry],
              }
            : ticket,
        ),
      )
    })

    return () => {
      unsubscribeTicketUpdate()
      unsubscribeNewMessage()
      unsubscribeStatusChange()
      unsubscribeAssignmentChange()
    }
  }, [ws])

  const refreshTickets = async () => {
    setLoading(true)
    try {
      const data = await ticketApi.getAll()
      setTickets(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh tickets")
    } finally {
      setLoading(false)
    }
  }

  return {
    tickets,
    loading,
    error,
    refreshTickets,
    isConnected: ws.isConnected(),
  }
}
