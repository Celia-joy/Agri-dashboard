import { Thermometer, Droplets, Waves, FlaskConical } from "lucide-react";
import StatCard from "./StatCard.jsx";

export default function OverviewCards({ current, histories, trends }) {
  const cards = [
    {
      label: "Temperature",
      value: current.temperature.toFixed(1),
      unit: "°C",
      icon: Thermometer,
      color: "#F97316",
      data: histories.temperature,
      trend: trends.temperature,
    },
    {
      label: "Humidity",
      value: current.humidity.toFixed(0),
      unit: "%",
      icon: Droplets,
      color: "#3B82F6",
      data: histories.humidity,
      trend: trends.humidity,
    },
    {
      label: "Soil Moisture",
      value: current.moisture.toFixed(0),
      unit: "%",
      icon: Waves,
      color: "#22C55E",
      data: histories.moisture,
      trend: trends.moisture,
    },
    {
      label: "Soil pH",
      value: current.ph.toFixed(2),
      unit: "pH",
      icon: FlaskConical,
      color: "#A855F7",
      data: histories.ph,
      trend: trends.ph,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => (
        <StatCard key={card.label} {...card} delay={i * 0.08} />
      ))}
    </section>
  );
}
