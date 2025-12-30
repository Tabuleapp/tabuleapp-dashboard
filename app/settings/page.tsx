"use client"

import { useState } from "react"
import { Settings, User, Bell, Shield, Palette, Globe, Database, Key, Save, ChevronRight } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { ParticleBackground } from "@/components/particle-background"
import { PageHeader } from "@/components/page-header"
import { toast } from "sonner"

const settingsSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Globe },
  { id: "database", label: "Database", icon: Database },
  { id: "api", label: "API Keys", icon: Key },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    critical: true,
    weekly: true,
  })

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex">
        <Sidebar />
        <main className="flex-1 ml-0 lg:ml-64">
          <PageHeader
            icon={Settings}
            title="Settings"
            description="Configure your platform preferences and integrations"
          />

          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Settings Navigation */}
              <div className="glass-card rounded-2xl p-4 lg:w-64 h-fit">
                <nav className="space-y-1">
                  {settingsSections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === section.id
                        ? "bg-[#00FFE5]/10 text-[#00FFE5]"
                        : "text-[#7D8A99] hover:text-[#e8eef5] hover:bg-[#0A2D5C]/30"
                        }`}
                    >
                      <section.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{section.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ml-auto transition-transform ${activeSection === section.id ? "rotate-90" : ""
                          }`}
                      />
                    </button>
                  ))}
                </nav>
              </div>

              {/* Settings Content */}
              <div className="flex-1 glass-card rounded-2xl p-6">
                {activeSection === "profile" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#e8eef5]">Profile Settings</h3>
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00FFE5] to-[#0A2D5C] flex items-center justify-center text-2xl font-bold text-[#030a14]">
                        JD
                      </div>
                      <div>
                        <button
                          onClick={() => toast.success("Opening avatar upload...")}
                          className="px-4 py-2 rounded-lg bg-[#00FFE5]/10 text-[#00FFE5] text-sm hover:bg-[#00FFE5]/20 transition-all"
                        >
                          Change Avatar
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-[#7D8A99] mb-2">Full Name</label>
                        <input
                          type="text"
                          defaultValue="John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#e8eef5] focus:outline-none focus:border-[#00FFE5]/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#7D8A99] mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="john@tabuleapp.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#e8eef5] focus:outline-none focus:border-[#00FFE5]/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#7D8A99] mb-2">Company</label>
                        <input
                          type="text"
                          defaultValue="TabuleApp Inc."
                          className="w-full px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#e8eef5] focus:outline-none focus:border-[#00FFE5]/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#7D8A99] mb-2">Role</label>
                        <input
                          type="text"
                          defaultValue="Administrator"
                          className="w-full px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#e8eef5] focus:outline-none focus:border-[#00FFE5]/50"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => toast.success("Profile changes saved successfully")}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FFE5] text-[#030a14] font-medium hover:bg-[#00FFE5]/90 transition-all glow-teal"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                )}

                {activeSection === "notifications" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#e8eef5]">Notification Preferences</h3>
                    <div className="space-y-4">
                      {[
                        { key: "email", label: "Email Notifications", desc: "Receive alerts and updates via email" },
                        { key: "push", label: "Push Notifications", desc: "Browser and mobile push notifications" },
                        { key: "sms", label: "SMS Notifications", desc: "Critical alerts via text message" },
                        {
                          key: "critical",
                          label: "Critical Alerts Only",
                          desc: "Only notify for critical system events",
                        },
                        { key: "weekly", label: "Weekly Digest", desc: "Receive a weekly summary report" },
                      ].map((item) => (
                        <div
                          key={item.key}
                          className="flex items-center justify-between p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10"
                        >
                          <div>
                            <p className="font-medium text-[#e8eef5]">{item.label}</p>
                            <p className="text-sm text-[#7D8A99]">{item.desc}</p>
                          </div>
                          <button
                            onClick={() => {
                              const newValue = !notifications[item.key as keyof typeof notifications]
                              setNotifications((prev) => ({
                                ...prev,
                                [item.key]: newValue,
                              }))
                              toast.success(`${item.label} ${newValue ? "enabled" : "disabled"}`)
                            }}
                            className={`w-12 h-6 rounded-full transition-all ${notifications[item.key as keyof typeof notifications] ? "bg-[#00FFE5]" : "bg-[#0A2D5C]"
                              }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full bg-white transition-transform ${notifications[item.key as keyof typeof notifications]
                                ? "translate-x-6"
                                : "translate-x-0.5"
                                }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSection === "security" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#e8eef5]">Security Settings</h3>
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-[#e8eef5]">Two-Factor Authentication</p>
                            <p className="text-sm text-[#7D8A99]">Add an extra layer of security</p>
                          </div>
                          <button
                            onClick={() => toast.info("Initializing 2FA setup wizard")}
                            className="px-4 py-2 rounded-lg bg-[#00FFE5]/10 text-[#00FFE5] text-sm hover:bg-[#00FFE5]/20 transition-all"
                          >
                            Enable
                          </button>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-[#e8eef5]">Change Password</p>
                            <p className="text-sm text-[#7D8A99]">Last changed 30 days ago</p>
                          </div>
                          <button
                            onClick={() => toast.info("Password update modal opening...")}
                            className="px-4 py-2 rounded-lg bg-[#0A2D5C]/50 text-[#7D8A99] text-sm hover:text-[#e8eef5] transition-all"
                          >
                            Update
                          </button>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-[#e8eef5]">Active Sessions</p>
                            <p className="text-sm text-[#7D8A99]">3 devices currently logged in</p>
                          </div>
                          <button
                            onClick={() => toast.info("Opening session management dashboard...")}
                            className="px-4 py-2 rounded-lg bg-[#ff4757]/10 text-[#ff4757] text-sm hover:bg-[#ff4757]/20 transition-all"
                          >
                            Manage
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === "api" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#e8eef5]">API Keys</h3>
                    <p className="text-[#7D8A99]">Manage your API keys for external integrations</p>
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-[#e8eef5]">Production Key</p>
                          <span className="text-xs px-2 py-1 rounded-full bg-[#00FFE5]/10 text-[#00FFE5]">Active</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <code className="flex-1 px-3 py-2 rounded-lg bg-[#030a14]/50 text-[#7D8A99] text-sm font-mono">
                            pk_live_••••••••••••••••••••
                          </code>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText("pk_live_tabule_production_key_xyz")
                              toast.success("API key copied to clipboard")
                            }}
                            className="px-3 py-2 rounded-lg bg-[#0A2D5C]/50 text-[#7D8A99] hover:text-[#e8eef5] text-sm transition-colors"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-[#e8eef5]">Development Key</p>
                          <span className="text-xs px-2 py-1 rounded-full bg-[#ffa502]/10 text-[#ffa502]">Test</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <code className="flex-1 px-3 py-2 rounded-lg bg-[#030a14]/50 text-[#7D8A99] text-sm font-mono">
                            pk_test_••••••••••••••••••••
                          </code>
                          <button className="px-3 py-2 rounded-lg bg-[#0A2D5C]/50 text-[#7D8A99] hover:text-[#e8eef5] text-sm">
                            Copy
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => toast.success("New production API key generated")}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#00FFE5]/10 text-[#00FFE5] hover:bg-[#00FFE5]/20 transition-all"
                    >
                      <Key className="w-4 h-4" />
                      Generate New Key
                    </button>
                  </div>
                )}

                {!["profile", "notifications", "security", "api"].includes(activeSection) && (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="p-4 rounded-full bg-[#00FFE5]/10 mb-4">
                      <Settings className="w-8 h-8 text-[#00FFE5]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#e8eef5] mb-2">
                      {settingsSections.find((s) => s.id === activeSection)?.label}
                    </h3>
                    <p className="text-[#7D8A99]">This section is coming soon</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
