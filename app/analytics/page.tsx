"use client"

import { useEffect, useState } from "react"
import { BarChart3, TrendingUp, TrendingDown, Zap, Cpu, Activity, Download, Share2 } from "lucide-react"
import { toast } from "sonner"
import {
  Line,
  LineChart,
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Sidebar } from "@/components/sidebar"
import { ParticleBackground } from "@/components/particle-background"
import { PageHeader } from "@/components/page-header"

const generateTimeData = () =>
  Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    devices: Math.floor(Math.random() * 1000) + 11000,
    energy: Math.floor(Math.random() * 50) + 150,
    anomalies: Math.floor(Math.random() * 5),
  }))

const weeklyData = [
  { day: "Mon", uptime: 99.2, alerts: 12, energy: 1240 },
  { day: "Tue", uptime: 98.8, alerts: 18, energy: 1180 },
  { day: "Wed", uptime: 99.5, alerts: 8, energy: 1320 },
  { day: "Thu", uptime: 99.1, alerts: 15, energy: 1290 },
  { day: "Fri", uptime: 98.9, alerts: 22, energy: 1150 },
  { day: "Sat", uptime: 99.7, alerts: 5, energy: 980 },
  { day: "Sun", uptime: 99.8, alerts: 3, energy: 890 },
]

const deviceTypeData = [
  { name: "Temperature", value: 35, color: "#00FFE5" },
  { name: "Vibration", value: 25, color: "#0A2D5C" },
  { name: "Pressure", value: 20, color: "#ffa502" },
  { name: "Flow", value: 12, color: "#7D8A99" },
  { name: "Other", value: 8, color: "#ff4757" },
]

export default function AnalyticsPage() {
  const [liveData, setLiveData] = useState(generateTimeData())

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData((prev) => {
        const newData = [...prev.slice(1)]
        newData.push({
          time: `${newData.length}:00`,
          devices: Math.floor(Math.random() * 1000) + 11000,
          energy: Math.floor(Math.random() * 50) + 150,
          anomalies: Math.floor(Math.random() * 5),
        })
        return newData
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const kpis = [
    { label: "Avg Uptime", value: "99.3%", change: "+0.2%", trend: "up", icon: Activity },
    { label: "Energy Saved", value: "847 kWh", change: "+12.4%", trend: "up", icon: Zap },
    { label: "Active Devices", value: "12,847", change: "+156", trend: "up", icon: Cpu },
    { label: "Alerts/Day", value: "11.8", change: "-24%", trend: "down", icon: TrendingDown },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex">
        <Sidebar />
        <main className="flex-1 ml-0 lg:ml-64">
          <PageHeader
            icon={BarChart3}
            title="Analytics"
            description="Deep insights into your IoT infrastructure performance"
          >
            <button
              onClick={() => toast.success("Analytics report shared successfully")}
              className="p-2 lg:p-3 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 text-[#7D8A99] hover:text-[#00FFE5] transition-all"
              title="Share Report"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => toast.success("Preparing report download...")}
              className="flex items-center gap-2 px-4 py-2 lg:py-3 rounded-xl bg-[#00FFE5]/10 text-[#00FFE5] hover:bg-[#00FFE5]/20 transition-all text-sm font-medium glow-teal"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </PageHeader>

          <div className="p-6 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="glass-card rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-[#00FFE5]/10">
                      <kpi.icon className="w-4 h-4 text-[#00FFE5]" />
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${kpi.trend === "up" ? "bg-[#00FFE5]/10 text-[#00FFE5]" : "bg-[#ff4757]/10 text-[#ff4757]"
                        }`}
                    >
                      {kpi.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-[#e8eef5]">{kpi.value}</p>
                  <p className="text-xs text-[#7D8A99] mt-1">{kpi.label}</p>
                </div>
              ))}
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Live Device Activity */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#00FFE5]/10">
                    <TrendingUp className="w-5 h-5 text-[#00FFE5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#e8eef5]">Device Activity</h3>
                    <p className="text-xs text-[#7D8A99]">Real-time active device count</p>
                  </div>
                </div>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={liveData}>
                      <defs>
                        <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00FFE5" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#00FFE5" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="time"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#7D8A99", fontSize: 10 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#7D8A99", fontSize: 10 }}
                        domain={[10000, 13000]}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10, 45, 92, 0.9)",
                          border: "1px solid rgba(0, 255, 229, 0.2)",
                          borderRadius: "8px",
                          color: "#e8eef5",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="devices"
                        stroke="#00FFE5"
                        strokeWidth={2}
                        fill="url(#activityGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Weekly Performance */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#00FFE5]/10">
                    <BarChart3 className="w-5 h-5 text-[#00FFE5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#e8eef5]">Weekly Uptime</h3>
                    <p className="text-xs text-[#7D8A99]">System availability percentage</p>
                  </div>
                </div>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#7D8A99", fontSize: 10 }} />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#7D8A99", fontSize: 10 }}
                        domain={[98, 100]}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10, 45, 92, 0.9)",
                          border: "1px solid rgba(0, 255, 229, 0.2)",
                          borderRadius: "8px",
                          color: "#e8eef5",
                        }}
                      />
                      <Bar dataKey="uptime" fill="#00FFE5" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Bottom Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Energy Consumption */}
              <div className="glass-card rounded-2xl p-6 lg:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#00FFE5]/10">
                    <Zap className="w-5 h-5 text-[#00FFE5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#e8eef5]">Energy Consumption</h3>
                    <p className="text-xs text-[#7D8A99]">Weekly power usage (kWh)</p>
                  </div>
                </div>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 229, 0.1)" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#7D8A99", fontSize: 10 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#7D8A99", fontSize: 10 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10, 45, 92, 0.9)",
                          border: "1px solid rgba(0, 255, 229, 0.2)",
                          borderRadius: "8px",
                          color: "#e8eef5",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="energy"
                        stroke="#00FFE5"
                        strokeWidth={2}
                        dot={{ fill: "#00FFE5", r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Device Types Distribution */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#00FFE5]/10">
                    <Cpu className="w-5 h-5 text-[#00FFE5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#e8eef5]">Device Types</h3>
                    <p className="text-xs text-[#7D8A99]">Fleet composition</p>
                  </div>
                </div>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviceTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        dataKey="value"
                        stroke="none"
                      >
                        {deviceTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10, 45, 92, 0.9)",
                          border: "1px solid rgba(0, 255, 229, 0.2)",
                          borderRadius: "8px",
                          color: "#e8eef5",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {deviceTypeData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-[#7D8A99]">{item.name}</span>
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
