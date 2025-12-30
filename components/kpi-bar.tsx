"use client"

import { Activity, Cpu, AlertTriangle, Zap, TrendingUp, TrendingDown } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

const kpis = [
  {
    label: "System Uptime",
    value: 99.97,
    suffix: "%",
    icon: Activity,
    trend: "up",
    trendValue: "+0.02%",
    color: "#00FFE5",
  },
  {
    label: "Active Devices",
    value: 12847,
    suffix: "",
    icon: Cpu,
    trend: "up",
    trendValue: "+124",
    color: "#00FFE5",
  },
  {
    label: "Anomalies Detected",
    value: 3,
    suffix: "",
    icon: AlertTriangle,
    trend: "down",
    trendValue: "-2",
    color: "#ffa502",
  },
  {
    label: "Energy Efficiency",
    value: 24,
    prefix: "+",
    suffix: "%",
    icon: Zap,
    trend: "up",
    trendValue: "+3.2%",
    color: "#00FFE5",
  },
]

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <>{count.toLocaleString()}</>
}



export function KpiBar() {
  const router = useRouter()

  const handleKpiClick = (label: string) => {
    switch (label) {
      case "System Uptime":
        router.push("/analytics")
        break
      case "Active Devices":
        router.push("/devices")
        break
      case "Anomalies Detected":
        router.push("/alerts")
        break
      case "Energy Efficiency":
        router.push("/reports")
        break
      default:
        toast.info(`Opening detailed report for ${label}...`)
    }
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="glass-card rounded-2xl p-5 hover:glow-teal transition-all duration-300 group cursor-pointer"
            onClick={() => handleKpiClick(kpi.label)}
          >
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${kpi.trend === "up" ? "text-[#00FFE5]" : "text-[#ffa502]"
                  }`}
              >
                {kpi.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.trendValue}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[#7D8A99] text-sm">{kpi.label}</p>
              <p className="text-3xl font-bold text-[#e8eef5] mt-1 group-hover:text-glow transition-all">
                {kpi.prefix}
                <AnimatedCounter value={kpi.value} />
                {kpi.suffix}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
