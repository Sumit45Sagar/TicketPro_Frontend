"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { QueueManagement } from "@/components/dashboard/queue-management"
import { PerformanceMetrics } from "@/components/dashboard/performance-metrics"
import { getCurrentUser } from "@/lib/auth"
import { queueApi, userApi, ticketApi, type Queue, type User, type Ticket } from "@/lib/api"

export default function QueuesPage() {
  const [user, setUser] = useState(getCurrentUser())
  const [queues, setQueues] = useState<Queue[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    if (user.role === "customer") {
      router.push("/dashboard")
      return
    }

    const fetchData = async () => {
      try {
        const [queuesData, usersData, ticketsData] = await Promise.all([
          queueApi.getAll(),
          userApi.getAll(),
          ticketApi.getAll(),
        ])
        setQueues(queuesData)
        setUsers(usersData)
        setTickets(ticketsData)
      } catch (error) {
        console.error("Failed to fetch data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user, router])

  const handleCreateQueue = async (data: { name: string; description: string; slaHours: number }) => {
    try {
      const newQueue = await queueApi.create(data)
      setQueues([...queues, newQueue])
    } catch (error) {
      console.error("Failed to create queue:", error)
    }
  }

  const handleAssignAgent = async (queueId: string, agentId: string) => {
    try {
      await queueApi.assignAgent(queueId, agentId)
      // Refresh queues to show updated assignments
      const updatedQueues = await queueApi.getAll()
      setQueues(updatedQueues)
    } catch (error) {
      console.error("Failed to assign agent:", error)
    }
  }

  if (!user || user.role === "customer") return null

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar userRole={user.role} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 md:ml-64 overflow-auto">
        <div className="p-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Queue Management</h1>
            <p className="text-muted-foreground mt-1">Manage service queues and monitor performance</p>
          </div>

          <QueueManagement
            queues={queues}
            users={users}
            onCreateQueue={handleCreateQueue}
            onAssignAgent={handleAssignAgent}
          />

          <PerformanceMetrics tickets={tickets} users={users} />
        </div>
      </div>
    </div>
  )
}
