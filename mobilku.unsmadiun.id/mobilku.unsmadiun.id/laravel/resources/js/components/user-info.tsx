import { useInitials } from '@/hooks/use-initials';
import { type User } from '@/types';

export function UserInfo({ user, showUsername = false }: { user: User; showUsername?: boolean }) {
    const getInitials = useInitials();

    return (
        <div className="flex items-center gap-3 w-full">
            <div className="size-10 rounded-2xl bg-[#1d4ed8] text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs font-heading">
                {getInitials(user.name) || 'TA'}
            </div>
            <div className="grid flex-1 text-left leading-tight min-w-0">
                <span className="truncate font-extrabold text-slate-900 text-xs sm:text-sm font-heading">
                    {user.name}
                </span>
                <span className="text-[10px] font-black text-[#1d4ed8] tracking-wider uppercase font-heading mt-0.5 truncate">
                    {user.role_name || (user.id === 1 || user.username?.includes('admin') ? 'KOORDINATOR / ADMIN' : 'CIVITAS AKADEMIKA')}
                </span>
                <span className="text-slate-400 text-[11px] truncate mt-0.5">
                    {user.email || `${user.username}@gmail.com`}
                </span>
            </div>
        </div>
    );
}
