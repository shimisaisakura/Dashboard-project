import { TotalCards } from "@/app/(dashboard)/dashboard/_data/dashboardData";
import { cn } from "cn";
import { TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
import { Card } from "../ui/card";

export default function Total({ card }: { card: TotalCards }) {
  return (
    <Card className="bg-card font-nunito flex-1 rounded-lg px-3 py-2 font-normal shadow-xl ring-0">
      <div className="flex items-center justify-between pb-2">
        <div>
          <div>{card.title}</div>
          <div className="font-nunito text-2xl font-bold">{card.value}</div>
        </div>
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${card.iconBg}`}
        >
          <card.icon className={`h-6 w-6 ${card.iconColor}`} />
        </div>
      </div>
      <div>
        <span
          className={cn(card.isPositive ? "text-green-500" : "text-red-500")}
        >
          {card.isPositive ? <TrendingUp /> : <TrendingDown />}
          <span>{card.percentage}%</span>&nbsp;
        </span>
        {card.change}
      </div>
    </Card>
  );
}
