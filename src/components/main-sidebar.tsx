'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Bot,
  User,
  LifeBuoy,
  Settings,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/modules', label: 'Módulos', icon: BookOpen },
  { href: '/community', label: 'Comunidade', icon: Users },
  { href: '/assistant', label: 'Assistente IA', icon: Bot },
  { href: '/profile', label: 'Perfil', icon: User },
];

export function MainSidebar() {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar-1');

  return (
    <Sidebar className="w-64" collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <BrainCircuit className="w-8 h-8 text-primary" />
            <span className="font-headline font-semibold text-xl group-data-[collapsible=icon]:hidden">
            BSM TDAH Academy
            </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Ajuda">
              <LifeBuoy className="h-5 w-5" />
              <span>Ajuda</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Configurações">
              <Settings className="h-5 w-5" />
              <span>Configurações</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="mt-2 border-t border-border pt-2">
            <div className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-foreground">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={userAvatar?.imageUrl} alt="User Avatar" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                    <span className="font-medium">Usuário</span>
                    <span className="text-xs text-muted-foreground">Plano Premium</span>
                </div>
                <LogOut className="ml-auto h-5 w-5 text-muted-foreground group-data-[collapsible=icon]:hidden"/>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
