import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "../ui/sidebar";
import { TextAlignCenter } from "lucide-react";

import Link from "next/link";

import GroupOneSidebar from "./GroupOneSidebar";

export default function AppSidebar() {
  return (
    <>
      <Sidebar collapsible="icon" side="left">
        <SidebarHeader className="flex h-16 items-center justify-center border-b border-transparent">
          <Link
            href="/dashboard"
            className="relative flex h-10 w-full items-center justify-center text-xl font-extrabold tracking-tight"
          >
            <div className="pointer-events-none scale-100 whitespace-nowrap opacity-100 transition-[opacity,transform,visibility] duration-150 ease-linear will-change-[opacity,transform] select-none group-data-[collapsible=icon]:invisible group-data-[collapsible=icon]:scale-95 group-data-[collapsible=icon]:opacity-0">
              <span className="text-blue-600">Dashboard</span>
              <span className="text-foreground">App</span>
            </div>
            <TextAlignCenter className="pointer-events-none absolute h-5 w-5 shrink-0 scale-75 opacity-0 transition-[opacity,transform] duration-200 ease-linear will-change-[opacity,transform] group-data-[collapsible=icon]:scale-100 group-data-[collapsible=icon]:opacity-100" />
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <GroupOneSidebar />
          <SidebarSeparator className="my-2" />
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild></SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </>
  );
}
