import AppSidebar from "@/components/layout/AppSidebar";
import Navbar from "@/components/Navbar";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { cookies } from "next/headers";
import React, { Suspense } from "react";

async function DynamicSidebarWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <div>
      <SidebarProvider defaultOpen={defaultOpen}>
        <AppSidebar />
        <main className="w-full">
          <SidebarTrigger className="fixed top-1 z-50" />

          <div className="bg-background sticky top-0 z-10 border-b px-6 py-4">
            <Navbar />
          </div>
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense
      fallback={
        <div className="bg-background text-foreground flex min-h-screen items-center justify-center">
          Loading dashboard layout......
        </div>
      }
    >
      <DynamicSidebarWrapper>{children}</DynamicSidebarWrapper>
    </Suspense>
  );
}
