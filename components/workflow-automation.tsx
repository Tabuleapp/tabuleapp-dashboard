"use client"

import { Workflow, Thermometer, MessageSquare, Zap, ChevronRight } from "lucide-react"
import { toast } from "sonner"

const workflowNodes = [
  { id: 1, type: "trigger", label: "Temperature > 45°C", icon: Thermometer, color: "#ffa502" },
  { id: 2, type: "action", label: "Send SMS Alert", icon: MessageSquare, color: "#00FFE5" },
  { id: 3, type: "action", label: "Reduce Power 30%", icon: Zap, color: "#00FFE5" },
]

export function WorkflowAutomation() {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#00FFE5]/10">
            <Workflow className="w-5 h-5 text-[#00FFE5]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#e8eef5]">Workflow Automation</h3>
            <p className="text-xs text-[#7D8A99]">No-code automation builder</p>
          </div>
        </div>

        <button
          onClick={() => toast.success("New workflow builder initialized")}
          className="px-4 py-2 rounded-xl bg-[#00FFE5]/10 text-[#00FFE5] text-sm font-medium hover:bg-[#00FFE5]/20 transition-colors"
        >
          + New Workflow
        </button>
      </div>

      {/* Workflow Canvas */}
      <div className="relative p-8 rounded-xl bg-[#030a14]/50 border border-[#00FFE5]/10 overflow-hidden">
        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 229, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 229, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        />

        {/* Workflow Nodes */}
        <div className="relative flex items-center justify-center gap-4 flex-wrap">
          {workflowNodes.map((node, index) => (
            <div key={node.id} className="flex items-center gap-4">
              {/* Node */}
              <div
                className={`
                  relative px-6 py-4 rounded-xl border-2 cursor-pointer transition-all hover:scale-105
                  ${node.type === "trigger"
                    ? "bg-[#ffa502]/10 border-[#ffa502]/50 hover:border-[#ffa502]"
                    : "bg-[#00FFE5]/10 border-[#00FFE5]/50 hover:border-[#00FFE5]"
                  }
                `}
                style={{
                  boxShadow: `0 0 20px ${node.type === "trigger" ? "rgba(255, 165, 2, 0.2)" : "rgba(0, 255, 229, 0.2)"}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <node.icon className="w-5 h-5" style={{ color: node.color }} />
                  <span className="text-sm font-medium text-[#e8eef5]">{node.label}</span>
                </div>

                {/* Node Type Badge */}
                <div
                  className={`
                    absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase
                    ${node.type === "trigger" ? "bg-[#ffa502] text-[#030a14]" : "bg-[#00FFE5] text-[#030a14]"}
                  `}
                >
                  {node.type}
                </div>
              </div>

              {/* Connector */}
              {index < workflowNodes.length - 1 && (
                <div className="flex items-center">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#00FFE5] to-[#00FFE5]/50" />
                  <ChevronRight className="w-4 h-4 text-[#00FFE5] -ml-1" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Active Workflows Counter */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0A2D5C]/50 border border-[#00FFE5]/10">
          <div className="w-2 h-2 rounded-full bg-[#00FFE5] pulse-glow" />
          <span className="text-xs text-[#7D8A99]">
            <span className="text-[#00FFE5] font-bold">47</span> active workflows
          </span>
        </div>
      </div>
    </div>
  )
}
