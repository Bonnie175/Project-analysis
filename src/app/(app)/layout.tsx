'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Briefcase,
  ClipboardCheck,
  MessageSquare,
  Folder,
  LineChart,
  Settings,
  Church,
  DollarSign,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserNav } from '@/components/user-nav';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/projects', icon: Briefcase, label: 'Projects' },
  { href: '/tasks', icon: ClipboardCheck, label: 'Tasks' },
  { href: '/finances', icon: DollarSign, label: 'Finances' },
  { href: '/discussions', icon: MessageSquare, label: 'Discussions' },
  { href: '/documents', icon: Folder, label: 'Documents' },
  { href: '/reports', icon: LineChart, label: 'Reports' },
  { href: '/admin', icon: Settings, label: 'Admin' },
];

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Church className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold">AIC Kiuani</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href}>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-14 items-center justify-end gap-4 border-b bg-background px-6">
            <UserNav />
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
        </SidebarInset>
    </SidebarProvider>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
      <AppLayoutContent>{children}</AppLayoutContent>
  );
}
