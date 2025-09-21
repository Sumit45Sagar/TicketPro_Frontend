"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, User, AlertCircle } from "lucide-react"
import type { Ticket } from "@/lib/api"

interface TicketCardProps {
  ticket: Ticket
  onAssign?: (ticketId: string) => void
  onView?: (ticketId: string) => void
  showAssignButton?: boolean
}

export function TicketCard({ ticket, onAssign, onView, showAssignButton = false }: TicketCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "closed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "text-red-600 dark:text-red-400"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400"
      case "low":
        return "text-green-600 dark:text-green-400"
      default:
        return "text-gray-600 dark:text-gray-400"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const isOverdue = new Date(ticket.dueDate) < new Date() && ticket.status !== "closed"

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-medium line-clamp-1">{ticket.subject}</CardTitle>
          <div className="flex items-center space-x-2">
            {isOverdue && <AlertCircle className="h-4 w-4 text-red-500" />}
            <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{ticket.description}</p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{formatDate(ticket.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <AlertCircle className={`h-3 w-3 ${getPriorityColor(ticket.priority)}`} />
              <span className={getPriorityColor(ticket.priority)}>{ticket.priority}</span>
            </div>
          </div>
          {ticket.assigneeId && (
            <div className="flex items-center space-x-1">
              <User className="h-3 w-3" />
              <span>Assigned</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => onView?.(ticket.id)} className="flex-1">
            View Details
          </Button>
          {showAssignButton && !ticket.assigneeId && (
            <Button size="sm" onClick={() => onAssign?.(ticket.id)}>
              Assign to Me
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
