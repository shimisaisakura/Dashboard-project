"use client";
import React from "react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { usePathname } from "next/navigation";
import {
  Box,
  Heart,
  Layers,
  LayoutDashboardIcon,
  MessageCircleMore,
  PanelsTopLeft,
} from "lucide-react";
import Link from "next/link";
const items = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
  { title: "Products", href: "", icon: Box },
  { title: "Favorites", href: "", icon: Heart },
  { title: "Inbox", href: "", icon: MessageCircleMore },
  { title: "Order Lists", href: "", icon: Layers },
  { title: "Product Stock", href: "", icon: PanelsTopLeft },
];
export default function GroupOneSidebar() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((project) => {
            const isActive = pathname === project.href;
            return (
              <SidebarMenuItem key={project.title}>
                {isActive && (
                  <span className="absolute top-1/2 -left-2 h-9 w-1 -translate-y-1/2 rounded-r-md bg-blue-600" />
                )}
                <SidebarMenuButton
                  asChild
                  className={`${
                    isActive
                      ? "!bg-blue-600 !text-white hover:!bg-blue-600/90"
                      : "text-foreground/80 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Link href={project.href}>
                    <project.icon className="pointer-events-none absolute shrink-0 scale-75 opacity-0 transition-[opacity,transform] duration-200 ease-linear will-change-[opacity,transform] group-data-[collapsible=icon]:scale-100 group-data-[collapsible=icon]:opacity-100" />
                    <span className="pointer-events-none scale-100 whitespace-nowrap opacity-100 transition-[opacity,transform] duration-150 ease-linear will-change-[opacity,transform] group-data-[collapsible=icon]:scale-95 group-data-[collapsible=icon]:opacity-0">
                      {project.title}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
