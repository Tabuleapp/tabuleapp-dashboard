"use client"

import { useEffect, useState } from "react"
import { Signal } from "lucide-react"

const deviceLocations = [
  { id: 1, x: 25, y: 35, name: "NYC Data Center", devices: 2847, status: "healthy" },
  { id: 2, x: 48, y: 32, name: "London Hub", devices: 1923, status: "healthy" },
  { id: 3, x: 52, y: 28, name: "Berlin Node", devices: 1456, status: "warning" },
  { id: 4, x: 75, y: 40, name: "Tokyo Center", devices: 3201, status: "healthy" },
  { id: 5, x: 78, y: 55, name: "Singapore Hub", devices: 1842, status: "healthy" },
  { id: 6, x: 85, y: 70, name: "Sydney Node", devices: 987, status: "critical" },
  { id: 7, x: 15, y: 55, name: "São Paulo Hub", devices: 1256, status: "healthy" },
  { id: 8, x: 55, y: 45, name: "Dubai Center", devices: 892, status: "healthy" },
]

const connections = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [1, 7],
  [3, 7],
  [4, 7],
]

export function WorldMap() {
  const [hoveredDevice, setHoveredDevice] = useState<number | null>(null)
  const [dataFlowOffset, setDataFlowOffset] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDataFlowOffset((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#e8eef5]">Global Device Network</h2>
          <p className="text-sm text-[#7D8A99]">Real-time device connectivity across 8 regions</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#00FFE5]" />
            <span className="text-xs text-[#7D8A99]">Healthy</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ffa502]" />
            <span className="text-xs text-[#7D8A99]">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff4757]" />
            <span className="text-xs text-[#7D8A99]">Critical</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[400px] rounded-xl overflow-hidden bg-[#030a14]/50">
        {/* Grid Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {[...Array(10)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={`${(i + 1) * 10}%`}
              x2="100%"
              y2={`${(i + 1) * 10}%`}
              stroke="#00FFE5"
              strokeWidth="0.5"
            />
          ))}
          {[...Array(10)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${(i + 1) * 10}%`}
              y1="0"
              x2={`${(i + 1) * 10}%`}
              y2="100%"
              stroke="#00FFE5"
              strokeWidth="0.5"
            />
          ))}
        </svg>

        {/* Connection Lines with Data Flow */}
        <svg className="absolute inset-0 w-full h-full">
          {connections.map(([from, to], idx) => {
            const fromDevice = deviceLocations[from]
            const toDevice = deviceLocations[to]
            return (
              <g key={idx}>
                <line
                  x1={`${fromDevice.x}%`}
                  y1={`${fromDevice.y}%`}
                  x2={`${toDevice.x}%`}
                  y2={`${toDevice.y}%`}
                  stroke="#00FFE5"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                />
                <line
                  x1={`${fromDevice.x}%`}
                  y1={`${fromDevice.y}%`}
                  x2={`${toDevice.x}%`}
                  y2={`${toDevice.y}%`}
                  stroke="#00FFE5"
                  strokeWidth="2"
                  strokeOpacity="0.8"
                  strokeDasharray="4 8"
                  strokeDashoffset={dataFlowOffset}
                />
              </g>
            )
          })}
        </svg>

        {/* Device Markers */}
        {deviceLocations.map((device) => (
          <div
            key={device.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: `${device.x}%`, top: `${device.y}%` }}
            onMouseEnter={() => setHoveredDevice(device.id)}
            onMouseLeave={() => setHoveredDevice(null)}
            onClick={() => setHoveredDevice(hoveredDevice === device.id ? null : device.id)}
          >
            {/* Pulse Ring */}
            <div
              className={`absolute inset-0 rounded-full animate-ping ${device.status === "healthy"
                  ? "bg-[#00FFE5]/30"
                  : device.status === "warning"
                    ? "bg-[#ffa502]/30"
                    : "bg-[#ff4757]/30"
                }`}
              style={{ animationDuration: "2s" }}
            />

            {/* Marker */}
            <div
              className={`relative w-4 h-4 rounded-full ${device.status === "healthy"
                  ? "bg-[#00FFE5] shadow-[0_0_15px_rgba(0,255,229,0.8)]"
                  : device.status === "warning"
                    ? "bg-[#ffa502] shadow-[0_0_15px_rgba(255,165,2,0.8)]"
                    : "bg-[#ff4757] shadow-[0_0_15px_rgba(255,71,87,0.8)]"
                }`}
            />

            {/* Tooltip */}
            {hoveredDevice === device.id && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 glass-card rounded-lg p-3 z-10">
                <p className="text-sm font-semibold text-[#e8eef5]">{device.name}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Signal className="w-3 h-3 text-[#00FFE5]" />
                  <span className="text-xs text-[#7D8A99]">{device.devices.toLocaleString()} devices</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className={`w-2 h-2 rounded-full ${device.status === "healthy"
                        ? "bg-[#00FFE5]"
                        : device.status === "warning"
                          ? "bg-[#ffa502]"
                          : "bg-[#ff4757]"
                      }`}
                  />
                  <span className="text-xs text-[#7D8A99] capitalize">{device.status}</span>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Total Devices Counter */}
        <div className="absolute bottom-4 right-4 glass-card rounded-xl p-4">
          <p className="text-xs text-[#7D8A99]">Total Connected</p>
          <p className="text-2xl font-bold text-[#00FFE5] text-glow">
            {deviceLocations.reduce((acc, d) => acc + d.devices, 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}
