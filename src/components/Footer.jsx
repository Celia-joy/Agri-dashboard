import { Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-ink-muted sm:flex-row">
        <div className="flex items-center gap-2">
          <Sprout className="h-4 w-4 text-primary-dark" />
          <span>Smart Agriculture Dashboard &middot; NB-IoT Precision Agriculture</span>
        </div>
        <p className="text-xs">University Capstone Project &middot; Simulated Sensor Data</p>
      </div>
    </footer>
  );
}
