"use client"

import { Brain, AlertTriangle, Clock } from "lucide-react"
import { toast } from "sonner"

const anomalies = [
  {
    id: 1,
    type: "Bearing Failure",
    device: "Motor Unit #4721",
    score: 94,
    prediction: "11 days",
    severity: "critical",
  },
  {
    id: 2,
    type: "Temperature Spike",
    device: "Sensor Array #892",
    score: 78,
    prediction: "3 days",
    severity: "warning",
  },
  {
    id: 3,
    type: "Voltage Fluctuation",
    device: "Power Node #156",
    score: 65,
    prediction: "7 days",
    severity: "warning",
  },
]

export function AnomalyDetection() {
  return (
    <div className="glass-card rounded-2xl p-6 col-span-1 lg:col-span-1">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-[#00FFE5]/10">
          <Brain className="w-5 h-5 text-[#00FFE5]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#e8eef5]">AI Predictive Engine</h3>
          <p className="text-xs text-[#7D8A99]">Anomaly detection & forecasting</p>
        </div>
      </div>

      <div className="space-y-4">
        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            className={`p-4 rounded-xl border transition-all hover:scale-[1.02] cursor-pointer ${anomaly.severity === "critical"
                ? "bg-[#ff4757]/10 border-[#ff4757]/30"
                : "bg-[#ffa502]/10 border-[#ffa502]/30"
              }`}
            onClick={() => toast.info(`Analyzing anomaly: ${anomaly.type}...`)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className={`w-4 h-4 ${anomaly.severity === "critical" ? "text-[#ff4757]" : "text-[#ffa502]"}`}
                />
                <span className="text-sm font-semibold text-[#e8eef5]">{anomaly.type}</span>
              </div>
              <div
                className={`px-2 py-1 rounded-full text-xs font-bold ${anomaly.severity === "critical" ? "bg-[#ff4757]/20 text-[#ff4757]" : "bg-[#ffa502]/20 text-[#ffa502]"
                  }`}
              >
                {anomaly.score}% confidence
              </div>
            </div>

            <p className="text-xs text-[#7D8A99] mt-2">{anomaly.device}</p>

            <div className="flex items-center gap-2 mt-3">
              <Clock className="w-3 h-3 text-[#7D8A99]" />
              <span className="text-xs text-[#7D8A99]">
                Predicted failure in{" "}
                <span
                  className={
                    anomaly.severity === "critical" ? "text-[#ff4757] font-semibold" : "text-[#ffa502] font-semibold"
                  }
                >
                  {anomaly.prediction}
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Neural Network Visualization Placeholder */}
      <div className="mt-6 p-4 rounded-xl bg-[#0A2D5C]/30 border border-[#00FFE5]/10">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#7D8A99]">Model Accuracy</span>
          <span className="text-sm font-bold text-[#00FFE5]">98.7%</span>
        </div>
        <div className="w-full h-2 bg-[#0A2D5C] rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00FFE5] to-[#0A2D5C] rounded-full"
            style={{ width: "98.7%" }}
          />
        </div>
      </div>
    </div>
  )
}
