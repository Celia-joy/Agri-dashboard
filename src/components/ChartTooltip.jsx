// Shared, minimal tooltip used by every history chart so hover styling
// stays consistent across Temperature / Humidity / Moisture / pH.
export default function ChartTooltip({ active, payload, label, unit, color }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-lg border border-slate-100 bg-white px-3 py-2 shadow-card">
      <p className="text-[11px] font-medium text-ink-muted">{label}</p>
      <p className="text-sm font-semibold" style={{ color }}>
        {payload[0].value} {unit}
      </p>
    </div>
  );
}
