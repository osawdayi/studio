"use client";

import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  ListChecks,
  Users,
  ClipboardList,
} from "lucide-react";

import type { NavItem } from "@/lib/types";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/player-performance", label: "Player Performance", icon: TrendingUp },
  { href: "/draft-recommendation", label: "Draft Optimizer", icon: ListChecks },
  { href: "/team-analysis", label: "Team Analyzer", icon: Users },
  { href: "/lineup-optimization", label: "Lineup Optimizer", icon: ClipboardList },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <a href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
