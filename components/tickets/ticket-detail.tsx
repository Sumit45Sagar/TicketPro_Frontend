"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ticketApi, type Ticket } from "@/lib/api"
import { getCurrentUser } from "@/lib/auth"
import { useWebSocket } from "@/lib/websocket"
import {
  ArrowLeft,
  Clock,
  User,
  AlertCircle,
  Send,
  MessageSquare,
  Calendar,
  Tag,
  CheckCircle,
  XCircle,
} from "lucide-react"

interface TicketDetailProps {
  ticketId: string
}

export function TicketDetail({ ticketId }: TicketDetailProps) {
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [loading, setLoading] = useState(true)
  const [newMessage, setNewMessage] = useState("")
  const [sendingMessage, setSendingMessage] = useState(false)
  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [error, setError] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const user = getCurrentUser()
  const ws = useWebSocket()

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const data = await ticketApi.getById(ticketId)
        setTicket(data)
      } catch (error) {
        setError("Failed to load ticket details")
        console.error("Failed to fetch ticket:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTicket()
  }, [ticketId])

  useEffect(() => {
    if (!ticket || !user) return

    ws.connect().catch((error) => {
      console.error("Failed to connect to WebSocket:", error)
    })

    const unsubscribeMessage = ws.subscribe("new_message", (data) => {
      if (data.ticketId === ticketId) {
        setTicket((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            messages: [...prev.messages, data.message],
          }
        })
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
        }, 100)
      }
    })

    const unsubscribeStatus = ws.subscribe("status_change", (data) => {
      if (data.ticketId === ticketId) {
        setTicket((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            status: data.newStatus,
            activityLog: [...prev.activityLog, data.activityEntry],
          }
        })
      }
    })

    const unsubscribeAssignment = ws.subscribe("assignment_change", (data) => {
      if (data.ticketId === ticketId) {
        setTicket((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            assigneeId: data.assigneeId,
            status: data.newStatus,
            activityLog: [...prev.activityLog, data.activityEntry],
          }
        })
      }
    })

    return () => {
      unsubscribeMessage()
      unsubscribeStatus()
      unsubscribeAssignment()
    }
  }, [ticket, ticketId, user, ws])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [ticket?.messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !ticket) return

    setSendingMessage(true)
    try {
      const message = await ticketApi.addMessage(ticket.id, newMessage)
      setTicket({
        ...ticket,
        messages: [...ticket.messages, message],
      })
      setNewMessage("")

      ws.send({
        type: "new_message",
        data: {
          ticketId: ticket.id,
          ticketSubject: ticket.subject,
          message,
        },
      })
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setSendingMessage(false)
    }
  }

  const handleStatusChange = async (newStatus: string) => {
    if (!ticket) return

    setUpdatingStatus(true)
    try {
      const updatedTicket = await ticketApi.update(ticket.id, { status: newStatus })
      setTicket(updatedTicket)

      ws.send({
        type: "status_change",
        data: {
          ticketId: ticket.id,
          ticketSubject: ticket.subject,
          newStatus,
          oldStatus: ticket.status,
        },
      })
    } catch (error) {
      console.error("Failed to update status:", error)
    } finally {
      setUpdatingStatus(false)
    }
  }

  const handleAssignToMe = async () => {
    if (!ticket) return

    try {
      const updatedTicket = await ticketApi.assign(ticket.id)
      setTicket(updatedTicket)

      ws.send({
        type: "assignment_change",
        data: {
          ticketId: ticket.id,
          ticketSubject: ticket.subject,
          assigneeId: user?.id,
          assigneeName: user?.name,
        },
      })
    } catch (error) {
      console.error("Failed to assign ticket:", error)
    }
  }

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
      case "critical":
        return "text-red-600 dark:text-red-400"
      case "high":
        return "text-orange-600 dark:text-orange-400"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400"
      case "low":
        return "text-green-600 dark:text-green-400"
      default:
        return "text-gray-600 dark:text-gray-400"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const canUpdateStatus = user && (user.role === "agent" || user.role === "supervisor" || user.role === "admin")
  const canAssign = user && user.role === "agent" && !ticket?.assigneeId
  const isOverdue = ticket && new Date(ticket.dueDate) < new Date() && ticket.status !== "closed"

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  if (error || !ticket) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error || "Ticket not found"}</AlertDescription>
        </Alert>
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Go Back
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{ticket.subject}</h1>
            <p className="text-muted-foreground">Ticket #{ticket.id.slice(-8)}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {isOverdue && (
            <Badge variant="destructive" className="flex items-center space-x-1">
              <AlertCircle className="h-3 w-3" />
              <span>Overdue</span>
            </Badge>
          )}
          <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${ws.isConnected() ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-xs text-muted-foreground">{ws.isConnected() ? "Live" : "Offline"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Details */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{ticket.description}</p>
            </CardContent>
          </Card>

          {/* Messages */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Messages ({ticket.messages.length})</span>
                {ws.isConnected() && (
                  <Badge variant="outline" className="text-xs">
                    Live Updates
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {ticket.messages.length > 0 ? (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {ticket.messages.map((message) => (
                    <div key={message.id} className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {message.senderRole === "customer" ? "C" : message.senderRole === "agent" ? "A" : "S"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium capitalize">{message.senderRole}</span>
                          <span className="text-xs text-muted-foreground">{formatDate(message.timestamp)}</span>
                        </div>
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No messages yet</p>
              )}

              <Separator />

              {/* Add Message Form */}
              <form onSubmit={handleSendMessage} className="space-y-4">
                <Textarea
                  placeholder="Type your message here..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  rows={3}
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={!newMessage.trim() || sendingMessage}>
                    <Send className="h-4 w-4 mr-2" />
                    {sendingMessage ? "Sending..." : "Send Message"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          {(canUpdateStatus || canAssign) && (
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {canAssign && (
                  <Button onClick={handleAssignToMe} className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    Assign to Me
                  </Button>
                )}

                {canUpdateStatus && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Update Status</label>
                    <Select value={ticket.status} onValueChange={handleStatusChange} disabled={updatingStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Ticket Information */}
          <Card>
            <CardHeader>
              <CardTitle>Ticket Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Priority</span>
                <div className="flex items-center space-x-1">
                  <Tag className={`h-3 w-3 ${getPriorityColor(ticket.priority)}`} />
                  <span className={`text-sm font-medium capitalize ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span className="text-sm">{formatDate(ticket.createdAt)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Due Date</span>
                <div className="flex items-center space-x-1">
                  <Clock className={`h-3 w-3 ${isOverdue ? "text-red-500" : ""}`} />
                  <span className={`text-sm ${isOverdue ? "text-red-500 font-medium" : ""}`}>
                    {formatDate(ticket.dueDate)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Assignee</span>
                <div className="flex items-center space-x-1">
                  <User className="h-3 w-3" />
                  <span className="text-sm">{ticket.assigneeId ? "Assigned" : "Unassigned"}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">SLA Status</span>
                <div className="flex items-center space-x-1">
                  {ticket.slaBreached ? (
                    <>
                      <XCircle className="h-3 w-3 text-red-500" />
                      <span className="text-sm text-red-500 font-medium">Breached</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span className="text-sm text-green-500">On Track</span>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activity Log */}
          {ticket.activityLog.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Activity Log</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {ticket.activityLog.map((activity, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium">{activity.description}</p>
                      <p className="text-muted-foreground text-xs">{formatDate(activity.timestamp)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
