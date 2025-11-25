import Sidebar from "@/components/sidebar/Sidebar";
import Header from "@/components/header/Header";
import Filters from "@/components/header/Filters";
import SummaryCards from "@/components/summary/SummaryCards";
import StatusDonutChart from "@/components/charts/StatusDonutChart";
import SeverityBarChart from "@/components/charts/SeverityBarChart";
import SecurityPostureLineChart from "@/components/charts/SecurityPostureLineChart";

export default function Home() {
  return (
    <div className="flex h-screen bg-background-light">
      <aside className="w-64 bg-background-dark text-white p-4">
        <Sidebar />
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Header />
        <Filters />
        <SummaryCards />
        <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <StatusDonutChart />
          <SeverityBarChart />
          <div className="xl:col-span-1">
             <SecurityPostureLineChart />
          </div>
        </div>
      </main>
    </div>
  );
}
