import AppSidebar from "@/components/AppSidebar";
import Navbar from "@/components/Navbar";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import React from "react";

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen =
    cookieStore.get("sidebar_state")?.value === "true" ? true : false;
  return (
    <div>
      <SidebarProvider defaultOpen={defaultOpen}>
        <AppSidebar />
        <main className="w-full">
          <SidebarTrigger className="fixed top-0 z-50" />

          <div className="sticky top-0 z-10 px-6 py-4 border-b bg-background">
            <Navbar />
          </div>
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
