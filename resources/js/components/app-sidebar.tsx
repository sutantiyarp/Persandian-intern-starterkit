import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Award, BookOpen, ExternalLink, FileText, LayoutGrid, PanelTop, Shield, Users } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/admin/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Berita & Prestasi',
        url: '/admin/achievements',
        icon: Award,
    },
    {
        title: 'Regulasi',
        url: '/admin/regulations',
        icon: FileText,
    },
    { title: 'Kelola Pengguna', url: '/admin/users', icon: Users },
    { title: 'Panduan Magang', url: '/admin/internship-guide', icon: BookOpen },
    { title: 'Tugas, Fungsi & Layanan', url: '/admin/persandian-services', icon: Shield },
    { title: 'Header & Footer', url: '/admin/portal-layout', icon: PanelTop },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Lihat Portal Publik',
        url: '/',
        icon: ExternalLink,
        target: '_blank',
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
