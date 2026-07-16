import { motion } from "framer-motion";
import { CloudSun, Droplets, Wind } from "lucide-react";

export default function WeatherSummary({ weather }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="relative overflow-hidden rounded-xl2 border border-slate-100 bg-gradient-to-br from-primary-dark to-primary p-5 text-white shadow-soft"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/5" />

      <div className="relative flex items-start justify-between">
        <div>
          <h3 className="font-display text-base font-semibold">Local Weather</h3>
          <p className="text-xs text-white/70">{weather.condition}</p>
        </div>
        <CloudSun className="h-9 w-9 text-white/90" strokeWidth={1.75} />
      </div>

      <div className="relative mt-4">
        <span className="font-display text-4xl font-bold tabular-nums">{weather.temperature}°C</span>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur-sm">
          <p className="flex items-center gap-1.5 text-xs text-white/70">
            <Droplets className="h-3.5 w-3.5" />
            Humidity
          </p>
          <p className="mt-0.5 text-sm font-semibold">{weather.humidity}%</p>
        </div>
        <div className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur-sm">
          <p className="flex items-center gap-1.5 text-xs text-white/70">
            <Wind className="h-3.5 w-3.5" />
            Wind
          </p>
          <p className="mt-0.5 text-sm font-semibold">{weather.wind} km/h</p>
        </div>
      </div>
    </motion.section>
  );
}
