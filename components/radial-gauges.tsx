"use client"

import { Thermometer, Droplets, Gauge } from "lucide-react"

const gauges = [
  { label: "Temperature", value: 24.5, max: 50, unit: "°C", icon: Thermometer, color: "#00FFE5" },
  { label: "Humidity", value: 62, max: 100, unit: "%", icon: Droplets, color: "#00FFE5" },
  { label: "Pressure", value: 1013, max: 1100, unit: "hPa", icon: Gauge, color: "#00FFE5" },
]

export function RadialGauges() {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-[#00FFE5]/10">
          <Gauge className="w-5 h-5 text-[#00FFE5]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#e8eef5]">Environmental</h3>
          <p className="text-xs text-[#7D8A99]">Live sensor readings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {gauges.map((gauge) => {
          const percentage = (gauge.value / gauge.max) * 100
          const circumference = 2 * Math.PI * 40
          const strokeDashoffset = circumference - (percentage / 100) * circumference

          return (
            <div key={gauge.label} className="flex flex-col items-center">
              <div className="relative">
                <svg className="w-24 h-24 -rotate-90">
                  {/* Background circle */}
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#0A2D5C" strokeWidth="8" />
                  {/* Progress circle */}
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke={gauge.color}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_8px_rgba(0,255,229,0.8)]"
                  />
                </svg>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <gauge.icon className="w-4 h-4 text-[#00FFE5] mb-1" />
                  <span className="text-lg font-bold text-[#e8eef5]">{gauge.value}</span>
                  <span className="text-xs text-[#7D8A99]">{gauge.unit}</span>
                </div>
              </div>
              <p className="text-xs text-[#7D8A99] mt-2">{gauge.label}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
