"use client"

import { Shield, Clock } from "lucide-react"

export function DashboardHero() {
  return (
    <header className="p-4 sm:p-6 pb-0 pt-20 sm:pt-20 lg:pt-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[#e8eef5] text-glow">IoT Command Center</h1>
          <p className="text-[#7D8A99] mt-1 text-sm lg:text-base">
            Real-time monitoring and predictive analytics for your entire device fleet
          </p>
        </div>

        <div className="flex items-center gap-2 lg:gap-4 flex-wrap">
          {/* Live Status */}
          <div className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full glass-card">
            <div className="w-2 h-2 rounded-full bg-[#00FFE5] pulse-glow" />
            <span className="text-xs lg:text-sm text-[#e8eef5] font-medium">Live</span>
          </div>

          {/* Security Status */}
          <div className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full glass-card">
            <Shield className="w-3 h-3 lg:w-4 lg:h-4 text-[#00FFE5]" />
            <span className="text-xs lg:text-sm text-[#e8eef5]">Secure</span>
          </div>

          {/* Last Updated */}
          <div className="hidden sm:flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full glass-card">
            <Clock className="w-3 h-3 lg:w-4 lg:h-4 text-[#7D8A99]" />
            <span className="text-xs lg:text-sm text-[#7D8A99]">Updated 2s ago</span>
          </div>
        </div>
      </div>
    </header>
  )
}
