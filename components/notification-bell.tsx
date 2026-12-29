import Link from "next/link";
import { Bell } from "lucide-react";

export function NotificationBell({ count }: { count: number }) {
  return (
    <Link href="/notifications" className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10" aria-label="Notifications">
      <Bell className="h-4 w-4" />
      {count > 0 ? (
        <span className="absolute right-1.5 top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-400 px-1 text-[10px] font-bold text-slate-950">
          {count}
        </span>
      ) : null}
    </Link>
  );
}
