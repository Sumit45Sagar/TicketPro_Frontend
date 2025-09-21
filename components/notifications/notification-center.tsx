"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Bell, X, MessageSquare, UserCheck, AlertCircle, CheckCircle } from "lucide-react"
import { useWebSocket } from "@/lib/websocket"
import { getCurrentUser } from "@/lib/auth"

interface Notification {
  id: string
  type: "message" | "assignment" | "status_change" | "sla_warning" | "system"
  title: string
  message: string
  timestamp: string
  read: boolean
  ticketId?: string
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const ws = useWebSocket()
  const user = getCurrentUser()

  useEffect(() => {
    if (!user) return

    // Connect to WebSocket
    ws.connect().catch((error) => {
      console.error("Failed to connect to WebSocket:", error)
    })

    // Subscribe to notifications
    const unsubscribeMessage = ws.subscribe("new_message", (data) => {
      addNotification({
        type: "message",
        title: "New Message",
        message: `New message on ticket: ${data.ticketSubject}`,
        ticketId: data.ticketId,
      })
    })

    const unsubscribeAssignment = ws.subscribe("assignment_change", (data) => {
      addNotification({
        type: "assignment",
        title: "Ticket Assigned",
        message: `Ticket "${data.ticketSubject}" has been assigned to you`,
        ticketId: data.ticketId,
      })
    })

    const unsubscribeStatus = ws.subscribe("status_change", (data) => {
      addNotification({
        type: "status_change",
        title: "Status Updated",
        message: `Ticket "${data.ticketSubject}" status changed to ${data.newStatus}`,
        ticketId: data.ticketId,
      })
    })

    const unsubscribeNotification = ws.subscribe("notification", (data) => {
      addNotification({
        type: data.notificationType || "system",
        title: data.title,
        message: data.message,
        ticketId: data.ticketId,
      })
    })

    return () => {
      unsubscribeMessage()
      unsubscribeAssignment()
      unsubscribeStatus()
      unsubscribeNotification()
    }
  }, [user, ws])

  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
    }

    setNotifications((prev) => [newNotification, ...prev.slice(0, 49)]) // Keep only 50 notifications
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })))
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="h-4 w-4 text-blue-500" />
      case "assignment":
        return <UserCheck className="h-4 w-4 text-green-500" />
      case "status_change":
        return <CheckCircle className="h-4 w-4 text-purple-500" />
      case "sla_warning":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return date.toLocaleDateString()
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Notifications</CardTitle>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                    Mark all read
                  </Button>
                )}
                {notifications.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearAll}>
                    Clear all
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {notifications.length > 0 ? (
              <ScrollArea className="h-96">
                <div className="space-y-1">
                  {notifications.map((notification, index) => (
                    <div key={notification.id}>
                      <div
                        className={`p-4 hover:bg-muted/50 cursor-pointer transition-colors ${
                          !notification.read ? "bg-muted/30" : ""
                        }`}
                        onClick={() => {
                          markAsRead(notification.id)
                          if (notification.ticketId) {
                            window.location.href = `/dashboard/tickets/${notification.ticketId}`
                          }
                        }}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-foreground truncate">{notification.title}</p>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  removeNotification(notification.id)
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">{formatTime(notification.timestamp)}</p>
                          </div>
                        </div>
                      </div>
                      {index < notifications.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
                <p className="text-xs mt-1">You're all caught up!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
