"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getCurrentUser, removeStoredToken } from "@/lib/auth"
import { NotificationCenter } from "@/components/notifications/notification-center"
import {
  Ticket,
  Users,
  Settings,
  BarChart3,
  MessageSquare,
  LogOut,
  Menu,
  X,
  Home,
  UserCheck,
  Shield,
} from "lucide-react"

interface SidebarProps {
  userRole: "customer" | "agent" | "supervisor" | "admin"
}

export function Sidebar({ userRole }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const user = getCurrentUser()

  const handleLogout = () => {
    removeStoredToken()
    router.push("/")
  }

  const getNavigationItems = () => {
    const baseItems = [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: Home,
        roles: ["customer", "agent", "supervisor", "admin"],
      },
      {
        name: "My Tickets",
        href: "/dashboard/tickets",
        icon: Ticket,
        roles: ["customer", "agent", "supervisor", "admin"],
      },
    ]

    const roleSpecificItems = [
      {
        name: "Queue Management",
        href: "/dashboard/queues",
        icon: BarChart3,
        roles: ["agent", "supervisor", "admin"],
      },
      {
        name: "User Management",
        href: "/dashboard/users",
        icon: Users,
        roles: ["supervisor", "admin"],
      },
      {
        name: "System Settings",
        href: "/dashboard/settings",
        icon: Settings,
        roles: ["admin"],
      },
      {
        name: "Reports",
        href: "/dashboard/reports",
        icon: BarChart3,
        roles: ["supervisor", "admin"],
      },
    ]

    return [...baseItems, ...roleSpecificItems].filter((item) => item.roles.includes(userRole))
  }

  const navigationItems = getNavigationItems()

  const getRoleIcon = () => {
    switch (userRole) {
      case "admin":
        return Shield
      case "supervisor":
        return UserCheck
      case "agent":
        return MessageSquare
      default:
        return Users
    }
  }

  const RoleIcon = getRoleIcon()

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200 ease-in-out md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-sidebar-foreground">Ticketing System</h2>
              <NotificationCenter />
            </div>
            {user && (
              <div className="mt-3 flex items-center space-x-2">
                <RoleIcon className="h-4 w-4 text-sidebar-primary" />
                <div>
                  <p className="text-sm font-medium text-sidebar-foreground">{user.name}</p>
                  <p className="text-xs text-sidebar-foreground/70 capitalize">{user.role}</p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                  <div
                    className={cn(
                      "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </div>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <Button
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}
