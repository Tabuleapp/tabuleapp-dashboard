"use client"

import { Activity, Battery, Thermometer } from "lucide-react"
import { toast } from "sonner"

const devices = [
  {
    id: 1,
    name: "Sensor Array Alpha",
    type: "Temperature",
    status: "healthy",
    battery: 94,
    signal: 98,
    temp: 24.5,
  },
  {
    id: 2,
    name: "Motor Unit Beta",
    type: "Vibration",
    status: "warning",
    battery: 67,
    signal: 85,
    temp: 45.2,
  },
  {
    id: 3,
    name: "Pressure Node Gamma",
    type: "Pressure",
    status: "healthy",
    battery: 88,
    signal: 92,
    temp: 22.1,
  },
  {
    id: 4,
    name: "Flow Meter Delta",
    type: "Flow",
    status: "critical",
    battery: 12,
    signal: 45,
    temp: 52.8,
  },
]

export function DeviceHealth() {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-[#00FFE5]/10">
          <Activity className="w-5 h-5 text-[#00FFE5]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#e8eef5]">Device Health</h3>
          <p className="text-xs text-[#7D8A99]">Real-time status monitoring</p>
        </div>
      </div>

      <div className="space-y-3">
        {devices.map((device) => (
          <div
            key={device.id}
            className="p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10 hover:border-[#00FFE5]/30 transition-all cursor-pointer group"
            onClick={() => toast.info(`Viewing real-time diagnostics for ${device.name}...`)}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0">
              <div className="flex items-center gap-3">
                {/* Status Ring */}
                <div className="relative">
                  <svg className="w-10 h-10 -rotate-90">
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#0A2D5C" strokeWidth="3" />
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      fill="none"
                      stroke={
                        device.status === "healthy" ? "#00FFE5" : device.status === "warning" ? "#ffa502" : "#ff4757"
                      }
                      strokeWidth="3"
                      strokeDasharray={`${device.signal} 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div
                    className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${device.status === "healthy"
                      ? "text-[#00FFE5]"
                      : device.status === "warning"
                        ? "text-[#ffa502]"
                        : "text-[#ff4757]"
                      }`}
                  >
                    {device.signal}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#e8eef5] group-hover:text-[#00FFE5] transition-colors">
                    {device.name}
                  </p>
                  <p className="text-xs text-[#7D8A99]">{device.type}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                {/* Battery */}
                <div className="flex items-center gap-1">
                  <Battery
                    className={`w-4 h-4 ${device.battery > 50 ? "text-[#00FFE5]" : device.battery > 20 ? "text-[#ffa502]" : "text-[#ff4757]"
                      }`}
                  />
                  <span className="text-xs text-[#7D8A99]">{device.battery}%</span>
                </div>

                {/* Temperature */}
                <div className="flex items-center gap-1">
                  <Thermometer
                    className={`w-4 h-4 ${device.temp < 40 ? "text-[#00FFE5]" : device.temp < 50 ? "text-[#ffa502]" : "text-[#ff4757]"
                      }`}
                  />
                  <span className="text-xs text-[#7D8A99]">{device.temp}°C</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
