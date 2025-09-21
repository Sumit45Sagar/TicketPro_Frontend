import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Server,
  Database,
  Users,
  Activity,
  HardDrive,
  Cpu,
  MemoryStick as Memory,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"
import type { Ticket, User } from "@/lib/api"

interface SystemOverviewProps {
  tickets: Ticket[]
  users: User[]
}

export function SystemOverview({ tickets, users }: SystemOverviewProps) {
  // System health metrics (simulated)
  const systemHealth = {
    uptime: "99.9%",
    responseTime: "120ms",
    cpuUsage: 45,
    memoryUsage: 62,
    diskUsage: 38,
    activeConnections: 1247,
  }

  // User statistics
  const userStats = {
    total: users.length,
    admins: users.filter((u) => u.role === "admin").length,
    supervisors: users.filter((u) => u.role === "supervisor").length,
    agents: users.filter((u) => u.role === "agent").length,
    customers: users.filter((u) => u.role === "customer").length,
  }

  // Ticket statistics
  const ticketStats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    inProgress: tickets.filter((t) => t.status === "in-progress").length,
    closed: tickets.filter((t) => t.status === "closed").length,
    overdue: tickets.filter((t) => new Date(t.dueDate) < new Date() && t.status !== "closed").length,
  }

  // System alerts (simulated)
  const systemAlerts = [
    {
      type: "warning" as const,
      message: "High memory usage detected on server-02",
      timestamp: "2 minutes ago",
    },
    {
      type: "info" as const,
      message: "Scheduled maintenance window: Sunday 2:00 AM - 4:00 AM",
      timestamp: "1 hour ago",
    },
  ]

  return (
    <div className="space-y-6">
      {/* System Alerts */}
      {systemAlerts.length > 0 && (
        <div className="space-y-2">
          {systemAlerts.map((alert, index) => (
            <Alert key={index} variant={alert.type === "warning" ? "destructive" : "default"}>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                {alert.message}
                <span className="text-xs text-muted-foreground ml-2">({alert.timestamp})</span>
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{systemHealth.uptime}</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemHealth.responseTime}</div>
            <p className="text-xs text-muted-foreground">Average API response</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemHealth.activeConnections}</div>
            <p className="text-xs text-muted-foreground">Current connections</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Healthy</div>
            <p className="text-xs text-muted-foreground">All services operational</p>
          </CardContent>
        </Card>
      </div>

      {/* Resource Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Resource Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Cpu className="h-4 w-4" />
                <span className="text-sm font-medium">CPU Usage</span>
              </div>
              <span className="text-sm text-muted-foreground">{systemHealth.cpuUsage}%</span>
            </div>
            <Progress value={systemHealth.cpuUsage} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Memory className="h-4 w-4" />
                <span className="text-sm font-medium">Memory Usage</span>
              </div>
              <span className="text-sm text-muted-foreground">{systemHealth.memoryUsage}%</span>
            </div>
            <Progress value={systemHealth.memoryUsage} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <HardDrive className="h-4 w-4" />
                <span className="text-sm font-medium">Disk Usage</span>
              </div>
              <span className="text-sm text-muted-foreground">{systemHealth.diskUsage}%</span>
            </div>
            <Progress value={systemHealth.diskUsage} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* User & Ticket Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>User Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Total Users</span>
              <Badge variant="outline">{userStats.total}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Administrators</span>
              <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">{userStats.admins}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Supervisors</span>
              <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                {userStats.supervisors}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Agents</span>
              <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {userStats.agents}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Customers</span>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                {userStats.customers}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5" />
              <span>Ticket Statistics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Total Tickets</span>
              <Badge variant="outline">{ticketStats.total}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Open</span>
              <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {ticketStats.open}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">In Progress</span>
              <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                {ticketStats.inProgress}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Resolved</span>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                {ticketStats.closed}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Overdue</span>
              <Badge variant={ticketStats.overdue > 0 ? "destructive" : "outline"}>{ticketStats.overdue}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
