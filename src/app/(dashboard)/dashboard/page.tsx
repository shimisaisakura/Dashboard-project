import Total from "@/components/dashboard/Total";
import { dataTotalCards } from "./_data/dashboardData";
import AppSalesAreaChart from "./_components/AppSalesAreaChart";
import AppRevenueAreaChart from "./_components/AppRevenueAreaChart";

export default function Page() {
  return (
    <div className="min-h-full bg-slate-100 px-6 dark:bg-(--color-dashboard)">
      <div className="pt-7 text-3xl font-bold">
        <h1>Dashboard</h1>
      </div>
      <div className="grid grid-cols-1 gap-4.5 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {dataTotalCards.map((card, index) => (
          <Total key={index} card={card} />
        ))}
      </div>
      <div className="mb-7">
        <AppSalesAreaChart />
      </div>
      <div>
        <AppRevenueAreaChart />
      </div>
    </div>
  );
}
