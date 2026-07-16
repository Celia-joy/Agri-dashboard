import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import ChartTooltip from "./ChartTooltip.jsx";

export default function TemperatureChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-xl2 border border-slate-100 bg-white p-5 shadow-soft"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-ink">Temperature History</h3>
          <p className="text-xs text-ink-muted">Last 20 readings &middot; °C</p>
        </div>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#F97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 6" stroke="#EEF2F7" vertical={false} />
            <XAxis dataKey="time" tick={{ fontSize: 11, fill: "#94A3B8" }} tickLine={false} axisLine={false} minTickGap={30} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} tickLine={false} axisLine={false} width={34} domain={["auto", "auto"]} />
            <Tooltip content={<ChartTooltip unit="°C" color="#F97316" />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#F97316"
              strokeWidth={2.5}
              fill="url(#tempGradient)"
              isAnimationActive={true}
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
