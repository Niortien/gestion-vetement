"use client";

import type { ReactNode } from "react";
import { CommandBar } from "@/components/common/CommandBar";
import { MobileNav } from "@/components/common/MobileNav";
import { Sidebar } from "@/components/common/Sidebar";
import { SaisonGuirlande } from "@/components/common/saison/SaisonGuirlande";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-base lg:flex-row">
      <MobileNav />
      <Sidebar />
      <main id="contenu" className="relative flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6">
        <SaisonGuirlande taille="sm" className="-mx-4 -mt-4 mb-1 w-auto md:-mx-6 md:-mt-6" />
        {children}
      </main>
      <CommandBar />
    </div>
  );
}
