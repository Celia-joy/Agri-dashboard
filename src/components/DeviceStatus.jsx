import { motion } from "framer-motion";
import { SignalHigh, BatteryMedium, Cpu, Clock3, Wifi } from "lucide-react";

export default function DeviceStatus({ device }) {
  const batteryColor = device.battery > 40 ? "#22C55E" : device.battery > 15 ? "#F59E0B" : "#EF4444";

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-xl2 border border-slate-100 bg-white p-5 shadow-soft"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-ink">Device Status</h3>
          <p className="text-xs text-ink-muted">{device.name}</p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
            device.connected
              ? "border-green-100 bg-primary-light text-primary-dark"
              : "border-red-100 bg-red-50 text-danger"
          }`}
        >
          <Wifi className="h-3.5 w-3.5" />
          {device.connected ? "Connected" : "Offline"}
        </span>
      </div>

      <div className="space-y-4">
        <MetricRow icon={SignalHigh} label="Signal Strength" value={`${device.signalStrength}%`} percent={device.signalStrength} color="#3B82F6" />
        <MetricRow icon={BatteryMedium} label="Battery" value={`${device.battery}%`} percent={device.battery} color={batteryColor} />

        <div className="grid grid-cols-2 gap-4 pt-1">
          <InfoBlock icon={Cpu} label="Firmware" value={device.firmware} />
          <InfoBlock icon={Clock3} label="Last Update" value={device.lastUpdate} />
        </div>
        <InfoBlock icon={Wifi} label="Connection Type" value={device.connectionType} full />
      </div>
    </motion.section>
  );
}

function MetricRow({ icon: Icon, label, value, percent, color }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5 text-ink-muted">
          <Icon className="h-4 w-4" style={{ color }} />
          {label}
        </span>
        <span className="font-semibold text-ink tabular-nums">{value}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function InfoBlock({ icon: Icon, label, value, full }) {
  return (
    <div className={`rounded-xl bg-slate-50 px-3 py-2.5 ${full ? "col-span-2" : ""}`}>
      <p className="flex items-center gap-1.5 text-xs text-ink-muted">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}
