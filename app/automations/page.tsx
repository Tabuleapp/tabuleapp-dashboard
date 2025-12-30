"use client"

import { useState } from "react"
import {
  Workflow,
  Plus,
  Play,
  Pause,
  Trash2,
  Edit,
  Thermometer,
  MessageSquare,
  Zap,
  Bell,
  Mail,
  ChevronRight,
  MoreVertical,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { ParticleBackground } from "@/components/particle-background"
import { PageHeader } from "@/components/page-header"

const automations = [
  {
    id: 1,
    name: "High Temperature Alert",
    description: "Send SMS and reduce power when temperature exceeds threshold",
    trigger: { type: "Temperature > 45°C", icon: Thermometer },
    actions: [
      { type: "Send SMS Alert", icon: MessageSquare },
      { type: "Reduce Power 30%", icon: Zap },
    ],
    active: true,
    executions: 127,
    lastRun: "5 min ago",
  },
  {
    id: 2,
    name: "Battery Low Notification",
    description: "Email notification when device battery drops below 20%",
    trigger: { type: "Battery < 20%", icon: Zap },
    actions: [{ type: "Send Email", icon: Mail }],
    active: true,
    executions: 45,
    lastRun: "2 hours ago",
  },
  {
    id: 3,
    name: "Device Offline Alert",
    description: "Push notification when device goes offline for more than 10 minutes",
    trigger: { type: "Device Offline > 10min", icon: Bell },
    actions: [
      { type: "Push Notification", icon: Bell },
      { type: "Send Email", icon: Mail },
    ],
    active: false,
    executions: 23,
    lastRun: "1 day ago",
  },
  {
    id: 4,
    name: "Predictive Maintenance",
    description: "Schedule maintenance when AI predicts failure with >80% confidence",
    trigger: { type: "Failure Prediction > 80%", icon: Zap },
    actions: [
      { type: "Create Ticket", icon: MessageSquare },
      { type: "Send Email", icon: Mail },
    ],
    active: true,
    executions: 12,
    lastRun: "3 days ago",
  },
]

export default function AutomationsPage() {
  const [activeAutomations, setActiveAutomations] = useState(
    automations.reduce((acc, a) => ({ ...acc, [a.id]: a.active }), {} as Record<number, boolean>),
  )

  const toggleAutomation = (id: number) => {
    setActiveAutomations((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex">
        <Sidebar />
        <main className="flex-1 ml-0 lg:ml-64">
          <PageHeader
            icon={Workflow}
            title="Automations"
            description="Create and manage no-code workflow automations"
          />

          <div className="p-6 space-y-6">
            {/* Stats and Add Button */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex gap-4">
                <div className="glass-card rounded-xl px-5 py-3">
                  <p className="text-xs text-[#7D8A99]">Active Workflows</p>
                  <p className="text-xl font-bold text-[#00FFE5]">
                    {Object.values(activeAutomations).filter(Boolean).length}
                  </p>
                </div>
                <div className="glass-card rounded-xl px-5 py-3">
                  <p className="text-xs text-[#7D8A99]">Total Executions</p>
                  <p className="text-xl font-bold text-[#e8eef5]">
                    {automations.reduce((sum, a) => sum + a.executions, 0)}
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00FFE5]/10 text-[#00FFE5] hover:bg-[#00FFE5]/20 transition-all glow-teal">
                <Plus className="w-4 h-4" />
                <span className="font-medium">New Automation</span>
              </button>
            </div>

            {/* Automations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {automations.map((automation) => (
                <div
                  key={automation.id}
                  className={`glass-card rounded-2xl p-6 transition-all ${activeAutomations[automation.id] ? "border-[#00FFE5]/20" : "opacity-60"
                    }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-[#e8eef5]">{automation.name}</h3>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${activeAutomations[automation.id]
                            ? "bg-[#00FFE5]/10 text-[#00FFE5]"
                            : "bg-[#7D8A99]/10 text-[#7D8A99]"
                            }`}
                        >
                          {activeAutomations[automation.id] ? "Active" : "Paused"}
                        </span>
                      </div>
                      <p className="text-sm text-[#7D8A99] mt-1">{automation.description}</p>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-[#0A2D5C]/50 text-[#7D8A99]">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Workflow Visualization */}
                  <div className="relative p-4 rounded-xl bg-[#030a14]/50 border border-[#00FFE5]/10 mb-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      {/* Trigger */}
                      <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ffa502]/10 border border-[#ffa502]/30">
                        <automation.trigger.icon className="w-4 h-4 text-[#ffa502]" />
                        <span className="text-sm text-[#e8eef5]">{automation.trigger.type}</span>
                      </div>

                      <ChevronRight className="w-4 h-4 text-[#00FFE5]" />

                      {/* Actions */}
                      {automation.actions.map((action, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00FFE5]/10 border border-[#00FFE5]/30">
                            <action.icon className="w-4 h-4 text-[#00FFE5]" />
                            <span className="text-sm text-[#e8eef5]">{action.type}</span>
                          </div>
                          {index < automation.actions.length - 1 && <ChevronRight className="w-4 h-4 text-[#00FFE5]" />}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats and Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-xs text-[#7D8A99]">
                      <span>{automation.executions} executions</span>
                      <span>Last run: {automation.lastRun}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg bg-[#0A2D5C]/30 text-[#7D8A99] hover:text-[#e8eef5] hover:bg-[#0A2D5C]/50 transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleAutomation(automation.id)}
                        className={`p-2 rounded-lg transition-all ${activeAutomations[automation.id]
                          ? "bg-[#00FFE5]/10 text-[#00FFE5] hover:bg-[#00FFE5]/20"
                          : "bg-[#0A2D5C]/30 text-[#7D8A99] hover:text-[#e8eef5] hover:bg-[#0A2D5C]/50"
                          }`}
                      >
                        {activeAutomations[automation.id] ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>
                      <button className="p-2 rounded-lg bg-[#ff4757]/10 text-[#ff4757] hover:bg-[#ff4757]/20 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
