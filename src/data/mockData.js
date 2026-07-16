import { randomInRange, formatTime } from "../utils/helpers.js";

// Realistic operating ranges for each sensor, used both to seed history
// and to bound the live simulation so values never look absurd.
export const SENSOR_RANGES = {
  temperature: { min: 18, max: 35, unit: "°C", normal: [20, 32], critical: [18, 35] },
  humidity: { min: 45, max: 90, unit: "%", normal: [50, 85], critical: [45, 90] },
  moisture: { min: 25, max: 100, unit: "%", normal: [35, 90], critical: [25, 100] },
  ph: { min: 5.5, max: 8.0, unit: "pH", normal: [6.0, 7.5], critical: [5.5, 8.0] },
};

/** Build an initial history array of `points` readings ending "now". */
function seedHistory(min, max, points = 20, decimals = 1) {
  const now = Date.now();
  const history = [];
  let last = randomInRange(min, max, decimals);
  for (let i = points - 1; i >= 0; i--) {
    last = randomInRange(
      Math.max(min, last - (max - min) * 0.08),
      Math.min(max, last + (max - min) * 0.08),
      decimals
    );
    const time = new Date(now - i * 5000);
    history.push({ time: formatTime(time), value: last });
  }
  return history;
}

export function buildInitialHistories() {
  return {
    temperature: seedHistory(22, 30, 20, 1),
    humidity: seedHistory(55, 75, 20, 0),
    moisture: seedHistory(40, 75, 20, 0),
    ph: seedHistory(6.2, 7.2, 20, 2),
  };
}

export const DEVICE_INFO = {
  name: "NB-IoT Field Node — Sector A3",
  connected: true,
  signalStrength: 87, // percent
  battery: 76, // percent
  firmware: "v2.4.1",
  lastUpdate: "Just now",
  connectionType: "NB-IoT (Band 8)",
};

export const WEATHER = {
  temperature: 27,
  condition: "Partly Cloudy",
  humidity: 62,
  wind: 11, // km/h
};

export const INITIAL_ALERTS = [
  {
    id: "a1",
    title: "Soil Moisture Trending Low",
    description: "Sector A3 moisture dropped below optimal range for irrigation.",
    priority: "warning",
    timestamp: "5 min ago",
  },
  {
    id: "a2",
    title: "Sensor Node Reconnected",
    description: "NB-IoT link to Sector A3 was restored after brief signal loss.",
    priority: "normal",
    timestamp: "22 min ago",
  },
  {
    id: "a3",
    title: "High Temperature Warning",
    description: "Midday temperature approaching upper safe threshold.",
    priority: "critical",
    timestamp: "41 min ago",
  },
];

export const SENSOR_TABLE_SEED_COUNT = 8;
