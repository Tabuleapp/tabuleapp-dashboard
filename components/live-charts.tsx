"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, Area, AreaChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { TrendingUp, Zap } from "lucide-react"

const generateData = () => {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    devices: Math.floor(Math.random() * 1000) + 11000,
    energy: Math.floor(Math.random() * 50) + 150,
    anomalies: Math.floor(Math.random() * 5),
  }))
}

export function LiveCharts() {
  const [data, setData] = useState(generateData())

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Device Activity Chart */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-[#00FFE5]/10">
            <TrendingUp className="w-5 h-5 text-[#00FFE5]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#e8eef5]">Device Activity</h3>
            <p className="text-xs text-[#7D8A99]">24-hour active device count</p>
          </div>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="deviceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FFE5" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00FFE5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#7D8A99", fontSize: 10 }} />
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
                fill="url(#deviceGradient)"
                style={{ filter: "drop-shadow(0 0 8px rgba(0, 255, 229, 0.5))" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Energy Consumption Chart */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-[#00FFE5]/10">
            <Zap className="w-5 h-5 text-[#00FFE5]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#e8eef5]">Energy Consumption</h3>
            <p className="text-xs text-[#7D8A99]">Real-time power usage (kWh)</p>
          </div>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#7D8A99", fontSize: 10 }} />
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
                dot={false}
                style={{ filter: "drop-shadow(0 0 8px rgba(0, 255, 229, 0.5))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
