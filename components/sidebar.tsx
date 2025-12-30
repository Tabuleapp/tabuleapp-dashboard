"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import {
  LayoutDashboard,
  Cpu,
  BarChart3,
  Bell,
  Workflow,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Cpu, label: "Devices", href: "/devices" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Bell, label: "Alerts", href: "/alerts", badge: 3 },
  { icon: Workflow, label: "Automations", href: "/automations" },
  { icon: FileText, label: "Reports", href: "/reports" },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const closeMobileMenu = () => {
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-[60] p-2 rounded-xl bg-[#0A2D5C]/90 backdrop-blur-sm border border-[#00FFE5]/20 text-[#00FFE5] hover:bg-[#0A2D5C] transition-all glow-teal"
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen glass-card border-r border-[#00FFE5]/10 z-50 transition-all duration-300 flex flex-col",
          // Desktop behavior
          "lg:flex",
          collapsed ? "lg:w-20" : "lg:w-64",
          // Mobile behavior
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-[#00FFE5]/10 flex-shrink-0">
          <Link href="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
              <Image
                src="/Logo.svg"
                alt="TabuleApp Logo"
                width={56}
                height={56}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            {!collapsed && (
              <div>
                <h1 className="font-bold text-2xl text-[#e8eef5]">TabuleApp</h1>
                <p className="text-sm text-[#7D8A99]">IoT Platform</p>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMobileMenu}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                  isActive
                    ? "bg-[#00FFE5]/10 text-[#00FFE5] glow-teal"
                    : "text-[#7D8A99] hover:bg-[#0A2D5C]/50 hover:text-[#e8eef5]",
                )}
              >
                <item.icon
                  className={cn("w-5 h-5 flex-shrink-0", isActive && "drop-shadow-[0_0_8px_rgba(0,255,229,0.8)]")}
                />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-[#ff4757] text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="flex-shrink-0">
          {/* User Profile */}
          {user && (
            <div className="px-4 pb-3">
              <div
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10",
                  collapsed && "justify-center",
                )}
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00FFE5] to-[#0A2D5C] flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-[#030a14]" />
                </div>
                {!collapsed && (
                  <div className="overflow-hidden">
                    <p className="text-sm font-medium text-[#e8eef5] truncate">{user.name}</p>
                    <p className="text-xs text-[#7D8A99] truncate">{user.email}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Settings & Logout */}
          <div className="px-4 pb-3 space-y-2">
            <Link
              href="/settings"
              onClick={closeMobileMenu}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all",
                pathname === "/settings"
                  ? "bg-[#00FFE5]/10 text-[#00FFE5] glow-teal"
                  : "text-[#7D8A99] hover:bg-[#0A2D5C]/50 hover:text-[#e8eef5]",
              )}
            >
              <Settings className="w-5 h-5" />
              {!collapsed && <span className="text-sm font-medium">Settings</span>}
            </Link>

            <button
              onClick={() => {
                logout()
                closeMobileMenu()
              }}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-[#7D8A99] hover:bg-[#ff4757]/20 hover:text-[#ff4757]"
            >
              <LogOut className="w-5 h-5" />
              {!collapsed && <span className="text-sm font-medium">Logout</span>}
            </button>
          </div>

          {/* Collapse Button - Desktop Only */}
          <div className="px-4 pb-4">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:block w-full p-2 rounded-lg bg-[#0A2D5C]/50 text-[#7D8A99] hover:text-[#00FFE5] transition-colors"
            >
              {collapsed ? <ChevronRight className="w-4 h-4 mx-auto" /> : <ChevronLeft className="w-4 h-4 mx-auto" />}
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
