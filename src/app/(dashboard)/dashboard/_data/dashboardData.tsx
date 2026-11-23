import { ChartLine, Package, RotateCcwClock, Users } from "lucide-react";

export interface TotalCards {
  title: string;
  value: string;
  icon: React.ElementType;
  percentage: number;
  change: string;
  isPositive: boolean;
  iconBg: string;
  iconColor: string;
}

export const dataTotalCards = [
  {
    title: "Total User",
    value: "40,689",
    percentage: 8.5,
    change: "Up from yesterday",
    isPositive: true,
    icon: Users,
    iconBg: "bg-indigo-500/20 dark:bg-indigo-400",
    iconColor: "text-indigo-600 dark:text-white",
  },
  {
    title: "Total Order",
    value: "10,293",
    percentage: 1.3,
    change: "Up from past week",
    isPositive: true,
    icon: Package,
    iconBg: "bg-amber-500/20 dark:bg-amber-400",
    iconColor: "text-amber-600 dark:text-white",
  },
  {
    title: "Total Sales",
    value: "$89,000",
    percentage: 4.3,
    change: "Down from yesterday",
    isPositive: false,
    icon: ChartLine,
    iconBg: "bg-emerald-500/20 dark:bg-emerald-400",
    iconColor: "text-emerald-600 dark:text-white",
  },
  {
    title: "Total Pending",
    value: "2040",
    percentage: 1.8,
    change: "Up from yesterday",
    isPositive: true,
    icon: RotateCcwClock,
    iconBg: "bg-orange-500/20 dark:bg-orange-400",
    iconColor: "text-orange-600 dark:text-white",
  },
];
