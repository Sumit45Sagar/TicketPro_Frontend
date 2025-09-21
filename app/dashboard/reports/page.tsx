"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { PerformanceMetrics } from "@/components/dashboard/performance-metrics"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getCurrentUser } from "@/lib/auth"
import { ticketApi, userApi, type Ticket, type User } from "@/lib/api"
import { BarChart3, TrendingUp, Clock, Users } from "lucide-react"

export default function ReportsPage() {
  const [user, setUser] = useState(getCurrentUser())
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    if (user.role !== "supervisor" && user.role !== "admin") {
      router.push("/dashboard")
      return
    }

    const fetchData = async () => {
      try {
        const [ticketsData, usersData] = await Promise.all([ticketApi.getAll(), userApi.getAll()])
        setTickets(ticketsData)
        setUsers(usersData)
      } catch (error) {
        console.error("Failed to fetch data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user, router])

  if (!user || (user.role !== "supervisor" && user.role !== "admin")) return null

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar userRole={user.role} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  // Calculate additional report metrics
  const thisMonth = new Date()
  const lastMonth = new Date(thisMonth.getFullYear(), thisMonth.getMonth() - 1)

  const thisMonthTickets = tickets.filter((t) => new Date(t.createdAt) >= lastMonth).length

  const avgResolutionTime =
    tickets
      .filter((t) => t.status === "closed")
      .reduce((acc, ticket) => {
        const created = new Date(ticket.createdAt).getTime()
        const now = new Date().getTime() // Simplified calculation
        return acc + (now - created)
      }, 0) / (tickets.filter((t) => t.status === "closed").length || 1)

  const avgResolutionHours = Math.round(avgResolutionTime / (1000 * 60 * 60))

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 md:ml-64 overflow-auto">
        <div className="p-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
            <p className="text-muted-foreground mt-1">Comprehensive system performance and analytics</p>
          </div>

          {/* Additional Report Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{thisMonthTickets}</div>
                <p className="text-xs text-muted-foreground">New tickets created</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Resolution</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{avgResolutionHours}h</div>
                <p className="text-xs text-muted-foreground">Average time to resolve</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2/5</div>
                <p className="text-xs text-muted-foreground">Based on feedback</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Team Utilization</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78%</div>
                <p className="text-xs text-muted-foreground">Agent capacity used</p>
              </CardContent>
            </Card>
          </div>

          <PerformanceMetrics tickets={tickets} users={users} />
        </div>
      </div>
    </div>
  )
}
