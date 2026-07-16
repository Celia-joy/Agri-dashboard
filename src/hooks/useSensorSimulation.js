import { useEffect, useRef, useState } from "react";
import { SENSOR_RANGES, buildInitialHistories } from "../data/mockData.js";
import { nudgeValue, formatTime, getStatus } from "../utils/helpers.js";

const HISTORY_LENGTH = 20;
const TICK_MS = 4000;
const MAX_TABLE_ROWS = 8;

/**
 * Drives the entire "live" feel of the dashboard: current readings,
 * rolling chart history, and a recent-readings table — all updated
 * on an interval to simulate an NB-IoT sensor feed without a backend.
 */
export default function useSensorSimulation() {
  const [histories, setHistories] = useState(buildInitialHistories);
  const [tableRows, setTableRows] = useState([]);
  const [isLive, setIsLive] = useState(true);
  const isLiveRef = useRef(isLive);
  isLiveRef.current = isLive;

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isLiveRef.current) return;

      setHistories((prev) => {
        const next = {};
        for (const key of Object.keys(prev)) {
          const { min, max } = SENSOR_RANGES[key];
          const lastValue = prev[key][prev[key].length - 1].value;
          const step = key === "ph" ? 0.15 : (max - min) * 0.05;
          const decimals = key === "ph" ? 2 : key === "humidity" || key === "moisture" ? 0 : 1;
          const value = nudgeValue(lastValue, min, max, step, decimals);
          const point = { time: formatTime(new Date()), value };
          const series = [...prev[key], point].slice(-HISTORY_LENGTH);
          next[key] = series;
        }

        // Append a matching row to the readings table.
        const now = new Date();
        const row = {
          id: `${now.getTime()}`,
          time: formatTime(now),
          temperature: next.temperature[next.temperature.length - 1].value,
          humidity: next.humidity[next.humidity.length - 1].value,
          moisture: next.moisture[next.moisture.length - 1].value,
          ph: next.ph[next.ph.length - 1].value,
        };
        row.status = getRowStatus(row);
        setTableRows((prevRows) => [row, ...prevRows].slice(0, MAX_TABLE_ROWS));

        return next;
      });
    }, TICK_MS);

    return () => clearInterval(interval);
  }, []);

  // Derive current values (latest point of each series) for overview cards.
  const current = {
    temperature: histories.temperature[histories.temperature.length - 1].value,
    humidity: histories.humidity[histories.humidity.length - 1].value,
    moisture: histories.moisture[histories.moisture.length - 1].value,
    ph: histories.ph[histories.ph.length - 1].value,
  };

  // Simple trend: compare latest value to the one 5 readings ago.
  const trends = {};
  for (const key of Object.keys(histories)) {
    const series = histories[key];
    const compareIndex = Math.max(0, series.length - 6);
    const delta = series[series.length - 1].value - series[compareIndex].value;
    trends[key] = delta;
  }

  return { histories, current, trends, tableRows, isLive, setIsLive };
}

function getRowStatus(row) {
  const tempStatus = getStatus(row.temperature, SENSOR_RANGES.temperature.normal, SENSOR_RANGES.temperature.critical);
  const humidityStatus = getStatus(row.humidity, SENSOR_RANGES.humidity.normal, SENSOR_RANGES.humidity.critical);
  const moistureStatus = getStatus(row.moisture, SENSOR_RANGES.moisture.normal, SENSOR_RANGES.moisture.critical);
  const phStatus = getStatus(row.ph, SENSOR_RANGES.ph.normal, SENSOR_RANGES.ph.critical);
  const statuses = [tempStatus, humidityStatus, moistureStatus, phStatus];
  if (statuses.includes("critical")) return "critical";
  if (statuses.includes("warning")) return "warning";
  return "normal";
}
