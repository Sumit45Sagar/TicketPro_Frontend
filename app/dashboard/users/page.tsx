"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { UserTable } from "@/components/dashboard/user-table"
import { getCurrentUser } from "@/lib/auth"
import { userApi, type User } from "@/lib/api"

export default function UsersPage() {
  const [user, setUser] = useState(getCurrentUser())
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

    const fetchUsers = async () => {
      try {
        const data = await userApi.getAll()
        setUsers(data)
      } catch (error) {
        console.error("Failed to fetch users:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [user, router])

  const handleEditUser = (userToEdit: User) => {
    // TODO: Implement edit user modal
    console.log("Edit user:", userToEdit)
  }

  const handleDeleteUser = async (userId: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      try {
        await userApi.delete(userId)
        setUsers(users.filter((u) => u.id !== userId))
      } catch (error) {
        console.error("Failed to delete user:", error)
      }
    }
  }

  const handleAddUser = async (userData: {
    name: string
    email: string
    phone?: string
    role: "customer" | "agent" | "supervisor" | "admin"
    password: string
    assignedQueues?: string[]
  }) => {
    try {
      const newUser = await userApi.create(userData)
      setUsers([...users, newUser])
    } catch (error) {
      console.error("Failed to create user:", error)
      alert("Failed to create user. Please try again.")
    }
  }

  if (!user || (user.role !== "supervisor" && user.role !== "admin")) return null

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar userRole={user.role} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="animate-pulse space-y-4">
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
            <h1 className="text-3xl font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground mt-1">Manage system users and their roles</p>
          </div>

          <UserTable
            users={users}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
            onAdd={handleAddUser}
            canManageUsers={user.role === "admin"}
          />
        </div>
      </div>
    </div>
  )
}
