import { motion, AnimatePresence } from "framer-motion";
import { AlertOctagon, AlertTriangle, CheckCircle2, BellRing } from "lucide-react";

const PRIORITY_META = {
  critical: { icon: AlertOctagon, color: "#EF4444", bg: "bg-red-50", ring: "ring-red-100" },
  warning: { icon: AlertTriangle, color: "#F59E0B", bg: "bg-amber-50", ring: "ring-amber-100" },
  normal: { icon: CheckCircle2, color: "#22C55E", bg: "bg-primary-light", ring: "ring-green-100" },
};

export default function AlertPanel({ alerts }) {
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
          <h3 className="font-display text-base font-semibold text-ink">Alerts</h3>
          <p className="text-xs text-ink-muted">Recent field notifications</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50">
          <BellRing className="h-4 w-4 text-ink-muted" />
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {alerts.map((alert) => {
            const meta = PRIORITY_META[alert.priority];
            const Icon = meta.icon;
            return (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className={`flex items-start gap-3 rounded-xl border border-slate-100 ${meta.bg} p-3.5`}
              >
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ${meta.ring}`}>
                  <Icon className="h-4 w-4" style={{ color: meta.color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{alert.title}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{alert.description}</p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-ink-muted">{alert.timestamp}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
