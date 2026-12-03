import type { ReactNode } from "react";
import Head from "next/head";
import { AccountMenu } from "@/components/ui/account-menu";
import { AppShell } from "@/components/ui/app-shell";
import { APP_NAME } from "@/config/app";
import { dashboardNavigationGroups } from "./dashboardNavigation";

type DashboardLayoutProps = {
  children: ReactNode;
  title: string;
};

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <>
      <Head>
        <title>
          {title} | {APP_NAME}
        </title>
      </Head>
      <AppShell
        navigationGroups={dashboardNavigationGroups}
        brand="Store Dashboard"
        actions={
          <AccountMenu
            displayName="Alex Morgan"
            secondaryLabel="Store administrator"
          />
        }
      >
        {children}
      </AppShell>
    </>
  );
}
