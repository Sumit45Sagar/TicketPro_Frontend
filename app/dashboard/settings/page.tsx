"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { SystemSettings } from "@/components/dashboard/system-settings"
import { SystemOverview } from "@/components/dashboard/system-overview"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getCurrentUser } from "@/lib/auth"
import { ticketApi, userApi, type Ticket, type User } from "@/lib/api"

export default function SettingsPage() {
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

    if (user.role !== "admin") {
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

  const handleSaveSettings = async (settings: any) => {
    // TODO: Implement API call to save settings
    console.log("Saving settings:", settings)
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  if (!user || user.role !== "admin") return null

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar userRole={user.role} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 md:ml-64 overflow-auto">
        <div className="p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">System Administration</h1>
            <p className="text-muted-foreground mt-1">Manage system settings and monitor overall health</p>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="overview">System Overview</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <SystemOverview tickets={tickets} users={users} />
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <SystemSettings onSave={handleSaveSettings} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
