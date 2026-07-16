// Small, focused helpers shared across the dashboard.

/** Clamp a number between a min and max value. */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Random float within a range, fixed to `decimals` places. */
export function randomInRange(min, max, decimals = 1) {
  const value = Math.random() * (max - min) + min;
  return Number(value.toFixed(decimals));
}

/** Nudge a value slightly instead of jumping to a fully random one,
 *  so live charts look like a real sensor feed rather than noise. */
export function nudgeValue(current, min, max, maxStep, decimals = 1) {
  const step = randomInRange(-maxStep, maxStep, decimals);
  return Number(clamp(current + step, min, max).toFixed(decimals));
}

/** Format a Date into a short HH:MM:SS label for charts/tables. */
export function formatTime(date) {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

/** Format a Date into a friendly full date string for the header. */
export function formatFullDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Determine sensor status (normal / warning / critical) against thresholds. */
export function getStatus(value, [low, high], [criticalLow, criticalHigh]) {
  if (value <= criticalLow || value >= criticalHigh) return "critical";
  if (value <= low || value >= high) return "warning";
  return "normal";
}

/** Map a status keyword to Tailwind color classes used across the UI. */
export function statusColorClasses(status) {
  switch (status) {
    case "critical":
      return "text-danger bg-red-50 border-red-100";
    case "warning":
      return "text-warning bg-amber-50 border-amber-100";
    default:
      return "text-primary-dark bg-primary-light border-green-100";
  }
}
