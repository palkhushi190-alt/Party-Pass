import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";

import { ProfileAvatar } from "@/components/profile-avatar";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Party } from "@/lib/types";

export function PartyCard({ party }: { party: Party }) {
  return (
    <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-violet-500/40">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={party.coverImageUrl}
          alt={party.title}
          width={1200}
          height={800}
          unoptimized
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <StatusBadge label={party.status} variant={party.status === "published" ? "success" : "warning"} />
          {!party.isPublic ? <StatusBadge label="Private" variant="outline" /> : null}
        </div>
      </div>
      <CardContent className="space-y-4 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ProfileAvatar src={party.host.avatarUrl} name={party.host.fullName} size="sm" />
            <div>
              <p className="text-sm font-medium text-white">{party.host.fullName}</p>
              <p className="text-xs text-slate-400">@{party.host.username}</p>
            </div>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] uppercase tracking-[0.15em] text-slate-300">
            {party.partyType}
          </span>
        </div>

        <div>
          <Link href={`/party/${party.id}`} className="block text-xl font-semibold text-white hover:text-violet-200">
            {party.title}
          </Link>
          <p className="mt-2 line-clamp-2 text-sm text-slate-300">{party.description}</p>
        </div>

        <div className="space-y-2 text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-violet-300" />
            <span>{new Date(party.startTime).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-violet-300" />
            <span>{party.city}, {party.area}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-violet-300" />
            <span>{party.guestCount}/{party.maxGuests} guests</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <span className="text-xs uppercase tracking-[0.15em] text-slate-400">
            {party.isPublic ? "Public" : "Private"}
          </span>
          <Link href={`/party/${party.id}`}>
            <Button variant="secondary" size="sm">
              View details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
