import { DashboardHero } from "@/components/dashboard-hero"
import { KpiBar } from "@/components/kpi-bar"
import { WorldMap } from "@/components/world-map"
import { Sidebar } from "@/components/sidebar"
import { AnomalyDetection } from "@/components/anomaly-detection"
import { DeviceHealth } from "@/components/device-health"
import { LiveCharts } from "@/components/live-charts"
import { RadialGauges } from "@/components/radial-gauges"
import { WorkflowAutomation } from "@/components/workflow-automation"
import { ParticleBackground } from "@/components/particle-background"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />

      <div className="relative z-10 flex">
        <Sidebar />

        <main className="flex-1 ml-0 lg:ml-64">
          <DashboardHero />
          <KpiBar />

          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
            {/* Main Map Section */}
            <WorldMap />

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnomalyDetection />
              <DeviceHealth />
              <RadialGauges />
            </div>

            {/* Charts Row */}
            <LiveCharts />

            {/* Automation Builder */}
            <WorkflowAutomation />
          </div>
        </main>
      </div>
    </div>
  )
}
