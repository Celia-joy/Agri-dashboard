import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sprout, Radio } from "lucide-react";
import { formatFullDate, formatTime } from "../utils/helpers.js";

export default function Header({ isLive }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-20 border-b border-slate-200/70 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
            <Sprout className="h-6 w-6 text-primary-dark" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Smart Agriculture Dashboard
            </h1>
            <p className="text-sm text-ink-muted">NB-IoT Precision Farming &middot; Sector A3</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-ink">{formatFullDate(now)}</p>
            <p className="text-xs text-ink-muted tabular-nums">{formatTime(now)}</p>
          </div>

          <div
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
              isLive
                ? "border-green-100 bg-primary-light text-primary-dark"
                : "border-slate-200 bg-slate-100 text-ink-muted"
            }`}
          >
            <span className="relative flex h-2 w-2">
              {isLive && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isLive ? "bg-primary" : "bg-slate-400"
                }`}
              />
            </span>
            <Radio className="h-3.5 w-3.5" />
            {isLive ? "Live" : "Paused"}
          </div>
        </div>
      </div>
    </motion.header>
  );
}
