"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { StatsCard } from "@/components/dashboard/stats-card"
import { TicketCard } from "@/components/dashboard/ticket-card"
import { getCurrentUser } from "@/lib/auth"
import { useRealtimeTickets } from "@/hooks/use-realtime-tickets"
import { ticketApi } from "@/lib/api"
import { TicketIcon, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export default function DashboardPage() {
  const [user, setUser] = useState(getCurrentUser())
  const { tickets, loading, isConnected } = useRealtimeTickets()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
  }, [user, router])

  const handleAssignTicket = async (ticketId: string) => {
    try {
      await ticketApi.assign(ticketId)
      // The real-time hook will automatically update the tickets
    } catch (error) {
      console.error("Failed to assign ticket:", error)
    }
  }

  const handleViewTicket = (ticketId: string) => {
    router.push(`/dashboard/tickets/${ticketId}`)
  }

  if (!user) return null

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar userRole={user.role} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const getStatsForRole = () => {
    const openTickets = tickets.filter((t) => t.status === "open")
    const inProgressTickets = tickets.filter((t) => t.status === "in-progress")
    const closedTickets = tickets.filter((t) => t.status === "closed")
    const myTickets = tickets.filter((t) => t.assigneeId === user.id)

    if (user.role === "agent") {
      return [
        {
          title: "My Open Tickets",
          value: myTickets.filter((t) => t.status === "open").length,
          icon: TicketIcon,
          description: "Tickets assigned to you",
        },
        {
          title: "In Progress",
          value: myTickets.filter((t) => t.status === "in-progress").length,
          icon: Clock,
          description: "Currently working on",
        },
        {
          title: "Completed Today",
          value: myTickets.filter(
            (t) => t.status === "closed" && new Date(t.createdAt).toDateString() === new Date().toDateString(),
          ).length,
          icon: CheckCircle,
          description: "Resolved today",
        },
        {
          title: "Available Tickets",
          value: openTickets.filter((t) => !t.assigneeId).length,
          icon: AlertTriangle,
          description: "Unassigned tickets in your queues",
        },
      ]
    }

    return [
      {
        title: "Total Tickets",
        value: tickets.length,
        icon: TicketIcon,
        description: "All tickets in system",
      },
      {
        title: "Open",
        value: openTickets.length,
        icon: AlertTriangle,
        description: "Awaiting assignment",
      },
      {
        title: "In Progress",
        value: inProgressTickets.length,
        icon: Clock,
        description: "Being worked on",
      },
      {
        title: "Resolved",
        value: closedTickets.length,
        icon: CheckCircle,
        description: "Completed tickets",
      },
    ]
  }

  const getRecentTickets = () => {
    if (user.role === "agent") {
      // Show unassigned tickets in agent's queues and their assigned tickets
      return tickets
        .filter((t) => !t.assigneeId || t.assigneeId === user.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 6)
    }

    return tickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6)
  }

  const stats = getStatsForRole()
  const recentTickets = getRecentTickets()

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 md:ml-64 overflow-auto">
        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Welcome back, {user.name}
                <span className="text-lg font-normal text-muted-foreground ml-2">({user.role})</span>
              </h1>
              <p className="text-muted-foreground mt-2">Here's what's happening with your tickets today.</p>
            </div>
            {/* <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
              <span className="text-sm text-muted-foreground">{isConnected ? "Live Updates" : "Offline"}</span>
            </div> */}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          {/* Recent Tickets */}
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              {user.role === "agent" ? "Available & My Tickets" : "Recent Tickets"}
            </h2>
            {recentTickets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentTickets.map((ticket) => (
                  <TicketCard
                    key={ticket.id}
                    ticket={ticket}
                    onAssign={handleAssignTicket}
                    onView={handleViewTicket}
                    showAssignButton={user.role === "agent"}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <TicketIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No tickets available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
