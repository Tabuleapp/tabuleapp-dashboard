"use client"

import { useState } from "react"
import { FileText, Download, Calendar, Clock, BarChart3, Cpu, Zap, TrendingUp } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { ParticleBackground } from "@/components/particle-background"
import { PageHeader } from "@/components/page-header"
import { toast } from "sonner"

const reports = [
  {
    id: 1,
    name: "Monthly Performance Summary",
    type: "Performance",
    date: "Dec 1, 2025",
    size: "2.4 MB",
    status: "ready",
  },
  { id: 2, name: "Energy Consumption Report", type: "Energy", date: "Nov 30, 2025", size: "1.8 MB", status: "ready" },
  { id: 3, name: "Device Health Analysis", type: "Devices", date: "Nov 28, 2025", size: "3.1 MB", status: "ready" },
  { id: 4, name: "Anomaly Detection Log", type: "AI/ML", date: "Nov 25, 2025", size: "892 KB", status: "ready" },
  { id: 5, name: "Weekly Alert Summary", type: "Alerts", date: "Nov 24, 2025", size: "456 KB", status: "ready" },
  {
    id: 6,
    name: "Q4 Infrastructure Report",
    type: "Performance",
    date: "Generating...",
    size: "-",
    status: "generating",
  },
]

const reportTemplates = [
  {
    id: 1,
    name: "Performance Overview",
    icon: TrendingUp,
    description: "System uptime, response times, and efficiency metrics",
  },
  { id: 2, name: "Device Fleet Status", icon: Cpu, description: "Comprehensive device health and connectivity report" },
  { id: 3, name: "Energy Analysis", icon: Zap, description: "Power consumption trends and optimization opportunities" },
  { id: 4, name: "Custom Analytics", icon: BarChart3, description: "Build a custom report with selected metrics" },
]

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex">
        <Sidebar />
        <main className="flex-1 ml-0 lg:ml-64">
          <PageHeader icon={FileText} title="Reports" description="Generate and download detailed analytics reports" />

          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
            {/* Quick Generate Section */}
            <div className="glass-card rounded-2xl p-4 sm:p-6">
              <h3 className="text-lg font-bold text-[#e8eef5] mb-4">Quick Generate</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {reportTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => toast.success(`Generating ${template.name}...`)}
                    className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 hover:border-[#00FFE5]/30 hover:bg-[#0A2D5C]/50 transition-all text-left group"
                  >
                    <div className="p-3 rounded-lg bg-[#00FFE5]/10 w-fit mb-3 group-hover:glow-teal transition-all">
                      <template.icon className="w-5 h-5 text-[#00FFE5]" />
                    </div>
                    <h4 className="font-semibold text-[#e8eef5] mb-1">{template.name}</h4>
                    <p className="text-xs text-[#7D8A99]">{template.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Period Selector and Recent Reports */}
            <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
              {/* Period Selector */}
              <div className="glass-card rounded-2xl p-4 sm:p-6 lg:w-80">
                <h3 className="text-lg font-bold text-[#e8eef5] mb-4">Report Period</h3>
                <div className="space-y-2">
                  {[
                    { value: "week", label: "Last 7 Days" },
                    { value: "month", label: "Last 30 Days" },
                    { value: "quarter", label: "Last Quarter" },
                    { value: "year", label: "Last Year" },
                    { value: "custom", label: "Custom Range" },
                  ].map((period) => (
                    <button
                      key={period.value}
                      onClick={() => setSelectedPeriod(period.value)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${selectedPeriod === period.value
                        ? "bg-[#00FFE5]/10 text-[#00FFE5] border border-[#00FFE5]/30"
                        : "bg-[#0A2D5C]/30 text-[#7D8A99] hover:text-[#e8eef5] hover:bg-[#0A2D5C]/50"
                        }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{period.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Reports */}
              <div className="glass-card rounded-2xl p-4 sm:p-6 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-[#e8eef5]">Recent Reports</h3>
                  <button
                    onClick={() => toast.info("Opening full reports archive...")}
                    className="text-sm text-[#00FFE5] hover:underline"
                  >
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {reports.map((report) => (
                    <div
                      key={report.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 hover:border-[#00FFE5]/20 transition-all gap-4"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="p-2 rounded-lg bg-[#00FFE5]/10 flex-shrink-0">
                          <FileText className="w-4 h-4 text-[#00FFE5]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-medium text-[#e8eef5] truncate">{report.name}</h4>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                            <span className="text-[10px] sm:text-xs text-[#7D8A99] px-2 py-0.5 rounded bg-[#0A2D5C]/50">
                              {report.type}
                            </span>
                            <span className="text-[10px] sm:text-xs text-[#7D8A99] flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {report.date}
                            </span>
                            {report.status === "ready" && (
                              <span className="text-[10px] sm:text-xs text-[#7D8A99]">{report.size}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {report.status === "ready" ? (
                          <button
                            onClick={() => toast.success(`Downloading ${report.name}...`)}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#00FFE5]/10 text-[#00FFE5] hover:bg-[#00FFE5]/20 transition-all"
                          >
                            <Download className="w-4 h-4" />
                            <span className="text-sm">Download</span>
                          </button>
                        ) : (
                          <div className="flex items-center justify-center gap-2 px-4 py-2 text-[#ffa502]">
                            <div className="w-4 h-4 border-2 border-[#ffa502] border-t-transparent rounded-full animate-spin" />
                            <span className="text-sm">Generating...</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
