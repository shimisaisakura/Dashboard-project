"use client";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { revenueChartData } from "../_data/chartData";
const revenueChartConfig = {
  sales: {
    label: "Sales",
    color: "#f98d76", // Coral / Salmon orange sesuai gambar
  },
  profit: {
    label: "Profit",
    color: "#d89eff", // Soft Purple / Lavender sesuai gambar
  },
} satisfies ChartConfig;

export default function AppRevenueAreaChart() {
  const [selectedMonth, setSelectedMonth] = React.useState("october");
  const activeData =
    revenueChartData[selectedMonth] || revenueChartData.october;
  return (
    <Card className="border-0 shadow-xl ring-0">
      <CardHeader className="flex justify-between">
        <CardTitle className="text-2xl mb-4 px-2">Revenue</CardTitle>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-[130px] h-9 text-xs text-muted-foreground bg-background border-border">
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
        config={revenueChartConfig}
        className="min-h-[200px] max-h-[400px] w-full"
      >
        <AreaChart
          accessibilityLayer
          data={activeData}
          margin={{
            left: 12,
            right: 12,
          }}
        >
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
            content={
              <ChartTooltipContent
                hideLabel
                hideIndicator
                className="bg-orange-300 [&_*]:!text-white border-none font-semibold px-3 py-1.5 rounded-md shadow-md"
              />
            }
          />

          <Area
            dataKey="sales"
            type="natural"
            fill="var(--color-sales)"
            stroke="var(--color-sales)"
            fillOpacity={0.6}
            strokeWidth={0}
            dot={false}
          />
          <Area
            dataKey="profit"
            type="natural"
            fill="var(--color-profit)"
            stroke="var(--color-profit)"
            strokeWidth={0}
            dot={false}
          />
          <ChartLegend content={<ChartLegendContent />} />
        </AreaChart>
      </ChartContainer>
    </Card>
  );
}
