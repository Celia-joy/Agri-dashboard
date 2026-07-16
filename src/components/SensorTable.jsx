import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle, AlertOctagon } from "lucide-react";
import { statusColorClasses } from "../utils/helpers.js";

const STATUS_META = {
  normal: { label: "Normal", icon: CheckCircle2 },
  warning: { label: "Warning", icon: AlertTriangle },
  critical: { label: "Critical", icon: AlertOctagon },
};

export default function SensorTable({ rows }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-xl2 border border-slate-100 bg-white p-5 shadow-soft"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-ink">Recent Sensor Readings</h3>
          <p className="text-xs text-ink-muted">Streaming from Sector A3 field node</p>
        </div>
      </div>

      <div className="thin-scroll -mx-1 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">
              <th className="px-3 py-2.5">Time</th>
              <th className="px-3 py-2.5">Temperature</th>
              <th className="px-3 py-2.5">Humidity</th>
              <th className="px-3 py-2.5">Moisture</th>
              <th className="px-3 py-2.5">pH</th>
              <th className="px-3 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-sm text-ink-muted">
                    Waiting for the first live reading…
                  </td>
                </tr>
              )}
              {rows.map((row) => {
                const meta = STATUS_META[row.status];
                const Icon = meta.icon;
                return (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, backgroundColor: "#F0FDF4" }}
                    animate={{ opacity: 1, backgroundColor: "#FFFFFF" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="border-b border-slate-50 last:border-0"
                  >
                    <td className="px-3 py-2.5 tabular-nums text-ink-muted">{row.time}</td>
                    <td className="px-3 py-2.5 font-medium text-ink tabular-nums">{row.temperature.toFixed(1)}°C</td>
                    <td className="px-3 py-2.5 font-medium text-ink tabular-nums">{row.humidity.toFixed(0)}%</td>
                    <td className="px-3 py-2.5 font-medium text-ink tabular-nums">{row.moisture.toFixed(0)}%</td>
                    <td className="px-3 py-2.5 font-medium text-ink tabular-nums">{row.ph.toFixed(2)}</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusColorClasses(
                          row.status
                        )}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {meta.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
