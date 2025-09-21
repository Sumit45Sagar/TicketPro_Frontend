"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { CreateTicketForm } from "@/components/tickets/create-ticket-form"
import { getCurrentUser } from "@/lib/auth"

export default function CreateTicketPage() {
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
          <CreateTicketForm />
        </div>
      </div>
    </div>
  )
}
