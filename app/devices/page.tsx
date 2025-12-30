"use client"

import { useState } from "react"
import {
  Cpu,
  Activity,
  Battery,
  Thermometer,
  Wifi,
  Search,
  Filter,
  Plus,
  MoreVertical,
  MapPin,
  Clock,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { ParticleBackground } from "@/components/particle-background"
import { PageHeader } from "@/components/page-header"
import { toast } from "sonner"

const allDevices = [
  {
    id: 1,
    name: "Sensor Array Alpha",
    type: "Temperature",
    location: "Building A - Floor 1",
    status: "healthy",
    battery: 94,
    signal: 98,
    temp: 24.5,
    lastSeen: "2 min ago",
  },
  {
    id: 2,
    name: "Motor Unit Beta",
    type: "Vibration",
    location: "Building A - Floor 2",
    status: "warning",
    battery: 67,
    signal: 85,
    temp: 45.2,
    lastSeen: "5 min ago",
  },
  {
    id: 3,
    name: "Pressure Node Gamma",
    type: "Pressure",
    location: "Building B - Basement",
    status: "healthy",
    battery: 88,
    signal: 92,
    temp: 22.1,
    lastSeen: "1 min ago",
  },
  {
    id: 4,
    name: "Flow Meter Delta",
    type: "Flow",
    location: "Building C - Roof",
    status: "critical",
    battery: 12,
    signal: 45,
    temp: 52.8,
    lastSeen: "15 min ago",
  },
  {
    id: 5,
    name: "Humidity Sensor Epsilon",
    type: "Humidity",
    location: "Building A - Floor 3",
    status: "healthy",
    battery: 76,
    signal: 91,
    temp: 21.3,
    lastSeen: "3 min ago",
  },
  {
    id: 6,
    name: "Power Monitor Zeta",
    type: "Power",
    location: "Building B - Floor 1",
    status: "healthy",
    battery: 100,
    signal: 99,
    temp: 28.4,
    lastSeen: "1 min ago",
  },
  {
    id: 7,
    name: "Vibration Sensor Eta",
    type: "Vibration",
    location: "Building C - Floor 2",
    status: "warning",
    battery: 45,
    signal: 78,
    temp: 38.9,
    lastSeen: "8 min ago",
  },
  {
    id: 8,
    name: "Gas Detector Theta",
    type: "Gas",
    location: "Building A - Basement",
    status: "healthy",
    battery: 82,
    signal: 95,
    temp: 19.7,
    lastSeen: "2 min ago",
  },
]

export default function DevicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  const filteredDevices = allDevices.filter((device) => {
    const matchesSearch =
      device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = !filterStatus || device.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const statusCounts = {
    all: allDevices.length,
    healthy: allDevices.filter((d) => d.status === "healthy").length,
    warning: allDevices.filter((d) => d.status === "warning").length,
    critical: allDevices.filter((d) => d.status === "critical").length,
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex">
        <Sidebar />
        <main className="flex-1 ml-0 lg:ml-64">
          <PageHeader icon={Cpu} title="Device Fleet" description="Manage and monitor all connected IoT devices" />

          <div className="p-6 space-y-6">
            {/* Status Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "All Devices", count: statusCounts.all, color: "#00FFE5", filter: null },
                { label: "Healthy", count: statusCounts.healthy, color: "#00FFE5", filter: "healthy" },
                { label: "Warning", count: statusCounts.warning, color: "#ffa502", filter: "warning" },
                { label: "Critical", count: statusCounts.critical, color: "#ff4757", filter: "critical" },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setFilterStatus(filterStatus === item.filter ? null : item.filter)
                    if (item.filter) {
                      toast.info(`Filtering by ${item.label}`)
                    } else {
                      toast.info("Showing all devices")
                    }
                  }}
                  className={`glass-card rounded-xl p-4 text-left transition-all hover:scale-[1.02] ${filterStatus === item.filter ? "ring-2 ring-[#00FFE5]" : ""
                    }`}
                >
                  <p className="text-xs text-[#7D8A99] mb-1">{item.label}</p>
                  <p className="text-2xl font-bold" style={{ color: item.color }}>
                    {item.count}
                  </p>
                </button>
              ))}
            </div>

            {/* Search and Actions */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7D8A99]" />
                <input
                  type="text"
                  placeholder="Search devices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#e8eef5] placeholder-[#7D8A99] focus:outline-none focus:border-[#00FFE5]/50"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => toast.info("Advanced filter options opening...")}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#7D8A99] hover:text-[#e8eef5] hover:border-[#00FFE5]/30 transition-all"
                >
                  <Filter className="w-4 h-4" />
                  <span className="text-sm">Filter</span>
                </button>
                <button
                  onClick={() => toast.success("Opening add device wizard")}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#00FFE5]/10 text-[#00FFE5] hover:bg-[#00FFE5]/20 transition-all glow-teal"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-sm font-medium">Add Device</span>
                </button>
              </div>
            </div>

            {/* Device Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredDevices.map((device) => (
                <div
                  key={device.id}
                  className="glass-card rounded-xl p-5 hover:border-[#00FFE5]/30 transition-all cursor-pointer group"
                  onClick={() => toast.info(`Viewing details for ${device.name}...`)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <svg className="w-12 h-12 -rotate-90">
                          <circle cx="24" cy="24" r="20" fill="none" stroke="#0A2D5C" strokeWidth="4" />
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            fill="none"
                            stroke={
                              device.status === "healthy"
                                ? "#00FFE5"
                                : device.status === "warning"
                                  ? "#ffa502"
                                  : "#ff4757"
                            }
                            strokeWidth="4"
                            strokeDasharray={`${device.signal * 1.26} 126`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <Activity
                          className={`absolute inset-0 m-auto w-5 h-5 ${device.status === "healthy"
                            ? "text-[#00FFE5]"
                            : device.status === "warning"
                              ? "text-[#ffa502]"
                              : "text-[#ff4757]"
                            }`}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-[#e8eef5] group-hover:text-[#00FFE5] transition-colors">
                          {device.name}
                        </p>
                        <p className="text-xs text-[#7D8A99]">{device.type}</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toast.info(`Options for ${device.name} coming soon`)
                      }}
                      className="p-2 rounded-lg hover:bg-[#0A2D5C]/50 text-[#7D8A99] hover:text-[#e8eef5]"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-4 text-xs text-[#7D8A99]">
                    <MapPin className="w-3 h-3" />
                    <span>{device.location}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#00FFE5]/10">
                    <div className="flex items-center gap-2">
                      <Battery
                        className={`w-4 h-4 ${device.battery > 50 ? "text-[#00FFE5]" : device.battery > 20 ? "text-[#ffa502]" : "text-[#ff4757]"}`}
                      />
                      <span className="text-xs text-[#7D8A99]">{device.battery}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer
                        className={`w-4 h-4 ${device.temp < 40 ? "text-[#00FFE5]" : device.temp < 50 ? "text-[#ffa502]" : "text-[#ff4757]"}`}
                      />
                      <span className="text-xs text-[#7D8A99]">{device.temp}°C</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wifi
                        className={`w-4 h-4 ${device.signal > 80 ? "text-[#00FFE5]" : device.signal > 50 ? "text-[#ffa502]" : "text-[#ff4757]"}`}
                      />
                      <span className="text-xs text-[#7D8A99]">{device.signal}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 text-xs text-[#7D8A99]">
                    <Clock className="w-3 h-3" />
                    <span>Last seen: {device.lastSeen}</span>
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
