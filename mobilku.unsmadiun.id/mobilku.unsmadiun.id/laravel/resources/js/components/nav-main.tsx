import { Link, usePage } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ChevronRight } from 'lucide-react';
import * as _ from "underscore";

export function NavMain({ items = [], title = "" }: { items: NavItem[]; title?: string }) {
    const page = usePage();
    const auth = page.props.auth;

    const all_permissions = () => {
        let new_items = [];
        items.forEach(list => {
            new_items = new_items.concat(!_.isUndefined(list.permissions) ? list.permissions : []);
        });
        return new_items;
    };

    const foundUndefined = () => {
        let found = false;
        items.forEach(list => {
            if (_.isUndefined(list.permissions)) {
                found = true;
            }
        });
        return found;
    };

    return (
        <SidebarGroup className="px-2 py-0">
            {(auth.user.permissions.some(permission => all_permissions().includes(permission)) || foundUndefined()) && (
                <SidebarGroupLabel className="text-[10.5px] font-black text-slate-500 font-heading tracking-widest uppercase px-3 pt-2 pb-1.5">
                    {title}
                </SidebarGroupLabel>
            )}
            <SidebarMenu className="space-y-1">
                {items.map((item) => {
                    const isVisible = _.isUndefined(item.permissions) || item.permissions.some(p => auth.user.permissions.includes(p));
                    if (!isVisible) return null;

                    const isActive = item.href === page.url || (item.href !== '/dashboard' && page.url.startsWith(item.href));

                    if (!_.isUndefined(item.sub_menu)) {
                        return (
                            <Collapsible
                                key={item.title}
                                asChild
                                defaultOpen={item.isActive}
                                className="group/collapsible"
                            >
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <button
                                            className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-heading font-semibold transition-all cursor-pointer ${
                                                isActive
                                                    ? 'bg-blue-50 text-blue-700 font-extrabold shadow-2xs'
                                                    : 'text-slate-700 hover:text-blue-700 hover:bg-slate-50'
                                            }`}
                                        >
                                            {item.icon && (
                                                <item.icon className={`size-4.5 shrink-0 ${isActive ? 'text-amber-500' : 'text-blue-600'}`} />
                                            )}
                                            <span className="flex-1 text-left">{item.title}</span>
                                            <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 text-slate-400" />
                                        </button>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub className="pl-6 space-y-1 mt-1 border-l-2 border-slate-100 ml-4">
                                            {item.sub_menu.map((subItem) => {
                                                const isSubVisible = _.isUndefined(subItem.permissions) || subItem.permissions.some(p => auth.user.permissions.includes(p));
                                                if (!isSubVisible) return null;

                                                const isSubActive = subItem.href === page.url;

                                                return (
                                                    <SidebarMenuSubItem key={subItem.title}>
                                                        <SidebarMenuSubButton asChild>
                                                            <Link
                                                                href={subItem.href}
                                                                className={`block px-3 py-1.5 rounded-xl text-xs font-heading transition-colors ${
                                                                    isSubActive
                                                                        ? 'bg-blue-50 text-blue-700 font-bold'
                                                                        : 'text-slate-600 hover:text-blue-700 hover:bg-slate-50 font-medium'
                                                                }`}
                                                            >
                                                                <span>{subItem.title}</span>
                                                            </Link>
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                );
                                            })}
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>
                        );
                    }

                    return (
                        <SidebarMenuItem key={item.title}>
                            <Link
                                href={item.href}
                                prefetch
                                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-heading transition-all cursor-pointer ${
                                    isActive
                                        ? 'bg-blue-50/90 text-blue-700 font-extrabold shadow-2xs border border-blue-100/60'
                                        : 'text-slate-700 hover:text-blue-700 hover:bg-slate-50 font-semibold'
                                }`}
                            >
                                {item.icon && (
                                    <item.icon className={`size-4.5 shrink-0 transition-transform ${isActive ? 'text-amber-500 scale-105' : 'text-blue-600'}`} />
                                )}
                                <span className="flex-1 text-left">{item.title}</span>
                            </Link>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
