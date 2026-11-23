"use client";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import { monthlySalesData } from "../_data/chartData";
import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const chartData = monthlySalesData;

const chartConfig = {
  sales: {
    label: "Sales",
    color: "#3b82f6",
  },
} satisfies ChartConfig;
export default function AppSalesAreaChart() {
  const [selectedMonth, setSelectedMonth] = React.useState("october");
  const activeData = chartData[selectedMonth] || chartData.october;
  return (
    <Card className="border-0 shadow-xl ring-0">
      <CardHeader className="flex justify-between">
        <CardTitle className="mb-4 px-2 text-2xl">Sales Details</CardTitle>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="text-muted-foreground bg-background border-border h-9 w-[130px] text-xs">
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="october">October</SelectItem>
            <SelectItem value="november">November</SelectItem>
            <SelectItem value="december">December</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <ChartContainer
        config={chartConfig}
        className="max-h-[400px] min-h-[200px] w-full"
      >
        <AreaChart
          accessibilityLayer
          data={activeData}
          margin={{
            left: 12,
            right: 12,
          }}
        >
          <defs>
            <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-sales)"
                stopOpacity={0.25}
              />
              <stop
                offset="95%"
                stopColor="var(--color-sales)"
                stopOpacity={0.0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="volume"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            dataKey="sales"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />

          <ChartTooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;

              return (
                <div className="rounded-md bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white shadow-md">
                  {Number(payload[0].value).toLocaleString("en-US")}
                </div>
              );
            }}
          />

          <Area
            dataKey="sales"
            type="linear"
            fill="url(#fillSales)"
            stroke="var(--color-sales)"
            strokeWidth={2}
            dot={true}
          />
        </AreaChart>
      </ChartContainer>
    </Card>
  );
}
