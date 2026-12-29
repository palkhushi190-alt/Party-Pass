import Link from "next/link";

import { ProfileAvatar } from "@/components/profile-avatar";
import type { Profile } from "@/lib/types";

export function HostCard({ host }: { host: Profile }) {
  return (
    <Link href={`/profile/${host.username}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3 transition hover:border-violet-500/40 hover:bg-slate-900/80">
      <ProfileAvatar src={host.avatarUrl} name={host.fullName} size="md" />
      <div>
        <p className="font-medium text-white">{host.fullName}</p>
        <p className="text-sm text-slate-400">@{host.username}</p>
      </div>
    </Link>
  );
}
