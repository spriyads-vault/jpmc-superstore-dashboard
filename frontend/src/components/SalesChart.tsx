import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface SalesChartProps<T> {
  title: string;
  data: T[];
  xKey: keyof T & string;
  yKey: keyof T & string;
  color: string;
  formatter: (value: number) => string;
}

export function SalesChart<T extends Record<string, unknown>>({
  title,
  data,
  xKey,
  yKey,
  color,
  formatter,
}: SalesChartProps<T>) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">{title}</h2>
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} margin={{ top: 4, right: 24, left: 24, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey={xKey} tick={{ fontSize: 13 }} />
          <YAxis tick={{ fontSize: 13 }} tickFormatter={formatter} />
          <Tooltip
            formatter={(value) => [formatter(Number(value)), title]}
            contentStyle={{ fontSize: 13 }}
          />
          <Bar dataKey={yKey} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
