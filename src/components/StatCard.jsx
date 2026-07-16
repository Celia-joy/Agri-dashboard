import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";

/**
 * A single overview metric card: icon, current value, trend, and a
 * mini sparkline built from the same rolling history as the big charts.
 */
export default function StatCard({ label, value, unit, icon: Icon, color, data, trend, delay = 0 }) {
  const trendUp = trend > 0.05;
  const trendDown = trend < -0.05;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden rounded-xl2 border border-slate-100 bg-white p-5 shadow-soft transition-shadow hover:shadow-card"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-ink-muted">{label}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-display text-3xl font-bold tabular-nums text-ink">{value}</span>
            <span className="text-sm font-medium text-ink-muted">{unit}</span>
          </div>
        </div>
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${color}1A` }}
        >
          <Icon className="h-5 w-5" style={{ color }} strokeWidth={2.25} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div
          className={`flex items-center gap-1 text-xs font-semibold ${
            trendUp ? "text-primary-dark" : trendDown ? "text-danger" : "text-ink-muted"
          }`}
        >
          {trendUp && <ArrowUpRight className="h-3.5 w-3.5" />}
          {trendDown && <ArrowDownRight className="h-3.5 w-3.5" />}
          {!trendUp && !trendDown && <Minus className="h-3.5 w-3.5" />}
          {Math.abs(trend).toFixed(1)} last min
        </div>

        <div className="h-9 w-24">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={`spark-${label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                fill={`url(#spark-${label})`}
                isAnimationActive={true}
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
