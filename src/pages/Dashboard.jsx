import Header from "../components/Header.jsx";
import OverviewCards from "../components/OverviewCards.jsx";
import TemperatureChart from "../components/TemperatureChart.jsx";
import HumidityChart from "../components/HumidityChart.jsx";
import MoistureChart from "../components/MoistureChart.jsx";
import PHChart from "../components/PHChart.jsx";
import SensorTable from "../components/SensorTable.jsx";
import DeviceStatus from "../components/DeviceStatus.jsx";
import WeatherSummary from "../components/WeatherSummary.jsx";
import AlertPanel from "../components/AlertPanel.jsx";
import Footer from "../components/Footer.jsx";
import useSensorSimulation from "../hooks/useSensorSimulation.js";
import { DEVICE_INFO, WEATHER, INITIAL_ALERTS } from "../data/mockData.js";

export default function Dashboard() {
  const { histories, current, trends, tableRows, isLive } = useSensorSimulation();

  return (
    <div className="min-h-screen bg-background font-body">
      <Header isLive={isLive} />

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <OverviewCards current={current} histories={histories} trends={trends} />

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <TemperatureChart data={histories.temperature} />
          <HumidityChart data={histories.humidity} />
          <MoistureChart data={histories.moisture} />
          <PHChart data={histories.ph} />
        </section>

        <SensorTable rows={tableRows} />

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <DeviceStatus device={DEVICE_INFO} />
          <WeatherSummary weather={WEATHER} />
          <AlertPanel alerts={INITIAL_ALERTS} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
