import { useState } from "react";
import { SalesChart } from "./components/SalesChart";
import { useSalesData } from "./hooks/useSalesData";
import type { ProfitByCategoryItem, SalesByRegionItem } from "./types";

const REGIONS = ["All", "West", "East", "Central", "South"] as const;

const usd = (n: number) => `$${(n / 1000).toFixed(0)}K`;

function App() {
  const [selectedRegion, setSelectedRegion] = useState("All");

  const regionData = useSalesData<SalesByRegionItem>("sales-by-region", selectedRegion);
  const categoryData = useSalesData<ProfitByCategoryItem>("profit-by-category", selectedRegion);

  const loading = regionData.loading || categoryData.loading;
  const error = regionData.error || categoryData.error;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-semibold text-white">
            Superstore Sales Dashboard
          </h1>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="rounded border border-gray-600 bg-gray-800 px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-gray-500">
            Loading...
          </div>
        ) : error ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-red-600">
            <p>Something went wrong: {error}</p>
            <button
              onClick={() => { regionData.refetch(); categoryData.refetch(); }}
              className="rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg bg-white shadow-sm">
              <SalesChart
                title="Sales by Region"
                data={regionData.data}
                xKey="region"
                yKey="total_sales"
                color="#2563eb"
                formatter={usd}
              />
            </div>
            <div className="rounded-lg bg-white shadow-sm">
              <SalesChart
                title="Profit by Category"
                data={categoryData.data}
                xKey="category"
                yKey="total_profit"
                color="#16a34a"
                formatter={usd}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
