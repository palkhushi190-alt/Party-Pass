import { BellRing, CheckCheck } from "lucide-react";

import type { NotificationItem as NotificationItemType } from "@/lib/types";

export function NotificationItem({ item }: { item: NotificationItemType }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
      <div className="mt-0.5 rounded-xl bg-violet-500/15 p-2 text-violet-200">
        {item.isRead ? <CheckCheck className="h-4 w-4" /> : <BellRing className="h-4 w-4" />}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="font-medium text-white">{item.title}</p>
          {!item.isRead ? <span className="h-2.5 w-2.5 rounded-full bg-orange-400" /> : null}
        </div>
        <p className="mt-1 text-sm text-slate-300">{item.message}</p>
      </div>
    </div>
  );
}
