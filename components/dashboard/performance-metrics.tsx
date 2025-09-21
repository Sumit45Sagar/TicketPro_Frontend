import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Clock, CheckCircle, AlertTriangle, Users } from "lucide-react"
import type { Ticket, User } from "@/lib/api"

interface PerformanceMetricsProps {
  tickets: Ticket[]
  users: User[]
}

export function PerformanceMetrics({ tickets, users }: PerformanceMetricsProps) {
  const agents = users.filter((user) => user.role === "agent")

  // Calculate metrics
  const totalTickets = tickets.length
  const openTickets = tickets.filter((t) => t.status === "open").length
  const inProgressTickets = tickets.filter((t) => t.status === "in-progress").length
  const closedTickets = tickets.filter((t) => t.status === "closed").length
  const overdueTickets = tickets.filter((t) => new Date(t.dueDate) < new Date() && t.status !== "closed").length

  // Agent performance
  const agentPerformance = agents.map((agent) => {
    const agentTickets = tickets.filter((t) => t.assigneeId === agent.id)
    const resolved = agentTickets.filter((t) => t.status === "closed").length
    const active = agentTickets.filter((t) => t.status !== "closed").length
    const avgResolutionTime =
      agentTickets
        .filter((t) => t.status === "closed")
        .reduce((acc, ticket) => {
          const created = new Date(ticket.createdAt).getTime()
          const resolved = new Date().getTime() // Simplified - would need actual resolution time
          return acc + (resolved - created)
        }, 0) / (resolved || 1)

    return {
      ...agent,
      resolved,
      active,
      avgResolutionTime: Math.round(avgResolutionTime / (1000 * 60 * 60)), // Convert to hours
    }
  })

  const resolutionRate = totalTickets > 0 ? (closedTickets / totalTickets) * 100 : 0
  const slaCompliance = totalTickets > 0 ? ((totalTickets - overdueTickets) / totalTickets) * 100 : 100

  return (
    <div className="space-y-6">
      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTickets}</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
              <span>Open: {openTickets}</span>
              <span>•</span>
              <span>In Progress: {inProgressTickets}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolutionRate.toFixed(1)}%</div>
            <Progress value={resolutionRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SLA Compliance</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{slaCompliance.toFixed(1)}%</div>
            <div className="flex items-center space-x-1 text-xs mt-1">
              {slaCompliance >= 95 ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={slaCompliance >= 95 ? "text-green-600" : "text-red-600"}>{overdueTickets} overdue</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{agents.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {agentPerformance.filter((a) => a.active > 0).length} with active tickets
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Agent Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {agentPerformance.map((agent) => (
              <div key={agent.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-medium">{agent.name}</p>
                    <p className="text-sm text-muted-foreground">{agent.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <p className="font-medium text-green-600">{agent.resolved}</p>
                    <p className="text-muted-foreground">Resolved</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-blue-600">{agent.active}</p>
                    <p className="text-muted-foreground">Active</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium">{agent.avgResolutionTime}h</p>
                    <p className="text-muted-foreground">Avg Time</p>
                  </div>
                  <Badge variant={agent.active > 5 ? "destructive" : agent.active > 2 ? "secondary" : "default"}>
                    {agent.active > 5 ? "High Load" : agent.active > 2 ? "Moderate" : "Available"}
                  </Badge>
                </div>
              </div>
            ))}
            {agentPerformance.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No agents found.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
