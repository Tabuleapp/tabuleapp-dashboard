"use client"

import { useState } from "react"
import { Bell, AlertTriangle, Clock, CheckCircle, XCircle, Filter, Search, ChevronDown } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { ParticleBackground } from "@/components/particle-background"
import { PageHeader } from "@/components/page-header"
import { toast } from "sonner"

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Bearing Failure Predicted",
    device: "Motor Unit #4721",
    time: "2 min ago",
    message: "AI model predicts bearing failure within 11 days with 94% confidence",
    read: false,
  },
  {
    id: 2,
    type: "warning",
    title: "Temperature Threshold Exceeded",
    device: "Sensor Array #892",
    time: "15 min ago",
    message: "Temperature reading of 47.2°C exceeds threshold of 45°C",
    read: false,
  },
  {
    id: 3,
    type: "critical",
    title: "Connection Lost",
    device: "Flow Meter Delta",
    time: "32 min ago",
    message: "Device has been offline for more than 30 minutes",
    read: false,
  },
  {
    id: 4,
    type: "info",
    title: "Firmware Update Available",
    device: "All Devices",
    time: "1 hour ago",
    message: "New firmware v2.4.1 is available for 847 devices",
    read: true,
  },
  {
    id: 5,
    type: "warning",
    title: "Battery Low",
    device: "Vibration Sensor #156",
    time: "2 hours ago",
    message: "Battery level at 15%, replacement recommended",
    read: true,
  },
  {
    id: 6,
    type: "success",
    title: "Maintenance Completed",
    device: "Pressure Node Gamma",
    time: "3 hours ago",
    message: "Scheduled maintenance completed successfully",
    read: true,
  },
  {
    id: 7,
    type: "warning",
    title: "Signal Degradation",
    device: "Gas Detector Theta",
    time: "4 hours ago",
    message: "Signal strength dropped to 65%, check antenna",
    read: true,
  },
  {
    id: 8,
    type: "info",
    title: "New Device Registered",
    device: "Humidity Sensor #445",
    time: "5 hours ago",
    message: "Device successfully registered and configured",
    read: true,
  },
]

export default function AlertsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<string | null>(null)
  const [showDropdown, setShowDropdown] = useState(false)

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.device.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = !filterType || alert.type === filterType
    return matchesSearch && matchesFilter
  })

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <XCircle className="w-5 h-5 text-[#ff4757]" />
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-[#ffa502]" />
      case "success":
        return <CheckCircle className="w-5 h-5 text-[#00FFE5]" />
      default:
        return <Bell className="w-5 h-5 text-[#7D8A99]" />
    }
  }

  const getAlertStyle = (type: string) => {
    switch (type) {
      case "critical":
        return "border-[#ff4757]/30 bg-[#ff4757]/5"
      case "warning":
        return "border-[#ffa502]/30 bg-[#ffa502]/5"
      case "success":
        return "border-[#00FFE5]/30 bg-[#00FFE5]/5"
      default:
        return "border-[#7D8A99]/30 bg-[#7D8A99]/5"
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex">
        <Sidebar />
        <main className="flex-1 ml-0 lg:ml-64">
          <PageHeader icon={Bell} title="Alerts" description="Monitor and manage system alerts and notifications" />

          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Critical",
                  count: alerts.filter((a) => a.type === "critical").length,
                  color: "#ff4757",
                  filter: "critical",
                },
                {
                  label: "Warnings",
                  count: alerts.filter((a) => a.type === "warning").length,
                  color: "#ffa502",
                  filter: "warning",
                },
                {
                  label: "Info",
                  count: alerts.filter((a) => a.type === "info").length,
                  color: "#7D8A99",
                  filter: "info",
                },
                {
                  label: "Resolved",
                  count: alerts.filter((a) => a.type === "success").length,
                  color: "#00FFE5",
                  filter: "success",
                },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => setFilterType(filterType === item.filter ? null : item.filter)}
                  className={`glass-card rounded-xl p-4 text-left transition-all hover:scale-[1.02] ${filterType === item.filter ? "ring-2" : ""
                    }`}
                  style={{ ["--tw-ring-color" as string]: filterType === item.filter ? item.color : undefined }}
                >
                  <p className="text-xs text-[#7D8A99] mb-1">{item.label}</p>
                  <p className="text-2xl font-bold" style={{ color: item.color }}>
                    {item.count}
                  </p>
                </button>
              ))}
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7D8A99]" />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#e8eef5] placeholder-[#7D8A99] focus:outline-none focus:border-[#00FFE5]/50"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => toast.success("All alerts marked as read")}
                  className="px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#7D8A99] hover:text-[#e8eef5] transition-all text-sm font-medium"
                >
                  Mark all as read
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#7D8A99] hover:text-[#e8eef5] hover:border-[#00FFE5]/30 transition-all shadow-sm"
                  >
                    <Filter className="w-4 h-4" />
                    <span className="text-sm">
                      {filterType ? filterType.charAt(0).toUpperCase() + filterType.slice(1) : "All Types"}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showDropdown ? "rotate-180" : ""}`} />
                  </button>
                  {showDropdown && (
                    <div className="absolute top-full right-0 mt-2 w-40 glass-card rounded-xl p-2 z-10 shadow-2xl border border-[#00FFE5]/10 animate-in fade-in zoom-in duration-200">
                      {["All", "Critical", "Warning", "Info", "Success"].map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setFilterType(type === "All" ? null : type.toLowerCase())
                            setShowDropdown(false)
                            toast.info(`Filtering by ${type} alerts`)
                          }}
                          className="w-full text-left px-3 py-2 text-sm text-[#e8eef5] hover:bg-[#00FFE5]/10 hover:text-[#00FFE5] rounded-lg transition-colors"
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Alerts List */}
            <div className="space-y-3">
              {filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`glass-card rounded-xl p-5 border-l-4 ${getAlertStyle(alert.type)} transition-all hover:scale-[1.01] cursor-pointer ${!alert.read ? "ring-1 ring-[#00FFE5]/20" : ""
                    }`}
                  onClick={() => toast.info(`Viewing details for alert: ${alert.title}`)}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">{getAlertIcon(alert.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={`font-semibold ${!alert.read ? "text-[#e8eef5]" : "text-[#7D8A99]"}`}>
                            {alert.title}
                          </h3>
                          <p className="text-xs text-[#7D8A99] mt-1">{alert.device}</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[#7D8A99]">
                          <Clock className="w-3 h-3" />
                          <span>{alert.time}</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#7D8A99] mt-3">{alert.message}</p>
                    </div>
                    {!alert.read && <div className="w-2 h-2 rounded-full bg-[#00FFE5] flex-shrink-0 mt-2" />}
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
