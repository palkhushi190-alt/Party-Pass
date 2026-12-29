import { ProfileAvatar } from "@/components/profile-avatar";
import type { Profile } from "@/lib/types";

export function GuestList({ guests }: { guests: Profile[] }) {
  return (
    <div className="space-y-3">
      {guests.map((guest) => (
        <div key={guest.id} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/50 p-3">
          <div className="flex items-center gap-3">
            <ProfileAvatar src={guest.avatarUrl} name={guest.fullName} size="sm" />
            <div>
              <p className="font-medium text-white">{guest.fullName}</p>
              <p className="text-sm text-slate-400">@{guest.username}</p>
            </div>
          </div>
          <span className="text-xs uppercase tracking-[0.15em] text-slate-400">Approved</span>
        </div>
      ))}
    </div>
  );
}
