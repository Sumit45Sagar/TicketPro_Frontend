"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { TicketCard } from "@/components/dashboard/ticket-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getCurrentUser } from "@/lib/auth"
import { ticketApi, type Ticket } from "@/lib/api"
import { Search, Plus, TicketIcon } from "lucide-react"

export default function TicketsPage() {
  const [user, setUser] = useState(getCurrentUser())
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [assignmentFilter, setAssignmentFilter] = useState("all")
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    const fetchTickets = async () => {
      try {
        const data = await ticketApi.getAll()
        setTickets(data)
        setFilteredTickets(data)
      } catch (error) {
        console.error("Failed to fetch tickets:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [user, router])

  useEffect(() => {
    let filtered = tickets

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (ticket) =>
          ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ticket.id.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((ticket) => ticket.status === statusFilter)
    }

    // Priority filter
    if (priorityFilter !== "all") {
      filtered = filtered.filter((ticket) => ticket.priority.toLowerCase() === priorityFilter)
    }

    // Assignment filter
    if (assignmentFilter !== "all") {
      if (assignmentFilter === "assigned") {
        filtered = filtered.filter((ticket) => ticket.assigneeId)
      } else if (assignmentFilter === "unassigned") {
        filtered = filtered.filter((ticket) => !ticket.assigneeId)
      } else if (assignmentFilter === "mine" && user) {
        filtered = filtered.filter((ticket) => ticket.assigneeId === user.id)
      }
    }

    setFilteredTickets(filtered)
  }, [tickets, searchTerm, statusFilter, priorityFilter, assignmentFilter, user])

  const handleAssignTicket = async (ticketId: string) => {
    try {
      await ticketApi.assign(ticketId)
      // Refresh tickets
      const data = await ticketApi.getAll()
      setTickets(data)
    } catch (error) {
      console.error("Failed to assign ticket:", error)
    }
  }

  const handleViewTicket = (ticketId: string) => {
    router.push(`/dashboard/tickets/${ticketId}`)
  }

  const handleCreateTicket = () => {
    router.push("/dashboard/tickets/create")
  }

  const getTicketStats = () => {
    const total = filteredTickets.length
    const open = filteredTickets.filter((t) => t.status === "open").length
    const inProgress = filteredTickets.filter((t) => t.status === "in-progress").length
    const closed = filteredTickets.filter((t) => t.status === "closed").length
    const overdue = filteredTickets.filter((t) => new Date(t.dueDate) < new Date() && t.status !== "closed").length

    return { total, open, inProgress, closed, overdue }
  }

  if (!user) return null

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar userRole={user.role} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const stats = getTicketStats()

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 md:ml-64 overflow-auto">
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Tickets</h1>
              <p className="text-muted-foreground mt-1">Manage and track all support tickets</p>
            </div>
            {user.role === "customer" && (
              <Button onClick={handleCreateTicket}>
                <Plus className="h-4 w-4 mr-2" />
                Create Ticket
              </Button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-card p-4 rounded-lg border">
              <div className="text-2xl font-bold">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
            <div className="bg-card p-4 rounded-lg border">
              <div className="text-2xl font-bold text-blue-600">{stats.open}</div>
              <div className="text-sm text-muted-foreground">Open</div>
            </div>
            <div className="bg-card p-4 rounded-lg border">
              <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </div>
            <div className="bg-card p-4 rounded-lg border">
              <div className="text-2xl font-bold text-green-600">{stats.closed}</div>
              <div className="text-sm text-muted-foreground">Closed</div>
            </div>
            <div className="bg-card p-4 rounded-lg border">
              <div className="text-2xl font-bold text-red-600">{stats.overdue}</div>
              <div className="text-sm text-muted-foreground">Overdue</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tickets by subject, description, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            {(user.role === "agent" || user.role === "supervisor" || user.role === "admin") && (
              <Select value={assignmentFilter} onValueChange={setAssignmentFilter}>
                <SelectTrigger className="w-full lg:w-40">
                  <SelectValue placeholder="Assignment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tickets</SelectItem>
                  <SelectItem value="assigned">Assigned</SelectItem>
                  <SelectItem value="unassigned">Unassigned</SelectItem>
                  {user.role === "agent" && <SelectItem value="mine">My Tickets</SelectItem>}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Tickets Grid */}
          {filteredTickets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTickets.map((ticket) => (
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
              <p className="text-lg font-medium">No tickets found</p>
              <p className="text-sm mt-2">
                {searchTerm || statusFilter !== "all" || priorityFilter !== "all" || assignmentFilter !== "all"
                  ? "Try adjusting your search criteria."
                  : user.role === "customer"
                    ? "Create your first ticket to get started."
                    : "No tickets match your current view."}
              </p>
              {user.role === "customer" && (
                <Button onClick={handleCreateTicket} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Ticket
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
