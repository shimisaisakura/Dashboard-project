"use client";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import React from "react";

const banners = [
  {
    date: "September 12-22",
    title: "Enjoy free home delivery in this summer",
    subtitle: "Designer Dresses - Pick from trendy Designer Dress.",
  },
  {
    date: "October 1-15",
    title: "Up to 50% off on Smart Watches",
    subtitle: "Latest Tech - Upgrade your daily productivity gear.",
  },
];

export default function page() {
  return (
    <div className="min-h-full bg-slate-100 px-6 dark:bg-(--color-dashboard)">
      <h1>Products</h1>
      <Carousel>
        <CarouselContent className="">
          {banners.map((banner, index) => (
            <CarouselItem key={index}>
              <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-blue-600 to-blue-500 px-12 py-10 text-white shadow-sm md:px-20">
                <div className="relative z-10 max-w-md space-y-3">
                  <p className="text-xs font-medium text-blue-100">
                    {banner.date}
                  </p>
                  <h2 className="text-2xl leading-tight font-bold md:text-3xl">
                    {banner.title}
                  </h2>
                  <p className="text-sm text-blue-100">{banner.subtitle}</p>
                  <div className="pt-2">
                    <Button className="rounded-lg border-none bg-orange-500 px-6 text-white hover:bg-orange-600">
                      Get Started
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="absolute left-4 h-9 w-9 bg-white/70 hover:bg-white/40" />

        <CarouselNext className="absolute right-4 h-9 w-9 bg-white/70 hover:bg-white/40" />
      </Carousel>
    </div>
  );
}
