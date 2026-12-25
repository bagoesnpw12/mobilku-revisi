import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutGrid, 
    CarFront, 
    Users, 
    ShieldCheck, 
    SlidersHorizontal,
    History
} from 'lucide-react';
import AppLogo from './app-logo';

const mainMenu: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Pinjam Mobil Dinas',
        href: '/dashboard/pinjam_mobils',
        icon: CarFront,
        permissions: [
            'pinjam_mobil_add',
            'pinjam_mobil_update',
            'pinjam_mobil_update_status',
            'pinjam_mobil_delete',
            'pinjam_mobil_all',
            'pinjam_mobil_specific_user',
        ]
    },
];

const masterDataMenu: NavItem[] = [
    {
        title: 'Pengguna Data',
        href: '/dashboard/users',
        icon: Users,
        permissions: ["user_role_update", "user_sync", "user_update"]
    },
    {
        title: 'Peran Data',
        href: '/dashboard/roles',
        icon: ShieldCheck,
        permissions: ["role_add", "role_update", "role_delete"]
    },
    {
        title: 'Riwayat Peminjaman',
        href: '/dashboard/riwayat_peminjaman',
        icon: History,
        permissions: [
            'pinjam_mobil_add',
            'pinjam_mobil_update',
            'pinjam_mobil_update_status',
            'pinjam_mobil_delete',
            'pinjam_mobil_all',
            'pinjam_mobil_specific_user',
        ]
    },
    {
        title: 'Pengaturan',
        href: '/dashboard/pengaturans',
        icon: SlidersHorizontal,
        permissions: ["pengaturan"]
    },
];

export function AppSidebar() {
    const auth = usePage().props.auth;
    const { state } = useSidebar();

    return (
        <Sidebar collapsible="icon" variant="inset" className="border-r border-slate-200/80 bg-white notranslate" translate="no">
            <SidebarHeader className="p-4 border-b border-slate-100 bg-slate-50/60">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <Link href="/dashboard" prefetch className="block hover:opacity-90 transition-opacity">
                            <AppLogo />
                        </Link>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-2 py-4 space-y-4">
                <NavMain title="MENU UTAMA" items={mainMenu} />
                <NavMain title="DATA MASTER & PENGATURAN" items={masterDataMenu} />
            </SidebarContent>

            <SidebarFooter className="p-3 border-t border-slate-100 bg-white">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
