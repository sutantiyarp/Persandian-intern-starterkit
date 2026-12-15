import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem } from '@/types';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
    hideHeader = false,
}: {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    hideHeader?: boolean;
}) {
    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar">
                {hideHeader ? (
                    <div className="px-4 pt-4 md:hidden">
                        <SidebarTrigger aria-label="Buka menu navigasi" />
                    </div>
                ) : (
                    <AppSidebarHeader breadcrumbs={breadcrumbs} />
                )}
                {children}
            </AppContent>
        </AppShell>
    );
}
