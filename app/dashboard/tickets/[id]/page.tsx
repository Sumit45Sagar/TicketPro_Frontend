"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { TicketDetail } from "@/components/tickets/ticket-detail"
import { getCurrentUser } from "@/lib/auth"

interface TicketDetailPageProps {
  params: {
    id: string
  }
}

export default function TicketDetailPage({ params }: TicketDetailPageProps) {
  const [user, setUser] = useState(getCurrentUser())
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
  }, [user, router])

  if (!user) return null

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 md:ml-64 overflow-auto">
        <div className="p-8">
          <TicketDetail ticketId={params.id} />
        </div>
      </div>
    </div>
  )
}
