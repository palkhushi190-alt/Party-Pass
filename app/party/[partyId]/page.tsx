import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, ShieldCheck, Users } from "lucide-react";

import { HostCard } from "@/components/host-card";
import { JoinButton } from "@/components/join-button";
import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { demoParties } from "@/lib/demo-data";

export default function PartyDetailPage({ params }: { params: { partyId: string } }) {
  const party = demoParties.find((item) => item.id === params.partyId) ?? demoParties[0];

  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70">
          <Image
            src={party.coverImageUrl}
            alt={party.title}
            width={1200}
            height={800}
            unoptimized
            className="h-[320px] w-full object-cover sm:h-[420px]"
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-violet-200">{party.partyType}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">{party.isPublic ? "Public" : "Private"}</span>
            </div>
            <h1 className="mt-4 text-4xl font-semibold text-white">{party.title}</h1>
            <p className="mt-4 text-lg text-slate-300">{party.description}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 text-slate-300"><CalendarDays className="h-4 w-4 text-violet-300" /> Date</div>
                  <p className="mt-2 font-medium text-white">{new Date(party.startTime).toLocaleDateString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 text-slate-300"><MapPin className="h-4 w-4 text-violet-300" /> Location</div>
                  <p className="mt-2 font-medium text-white">{party.city}, {party.area}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 text-slate-300"><Users className="h-4 w-4 text-violet-300" /> Guests</div>
                  <p className="mt-2 font-medium text-white">{party.guestCount}/{party.maxGuests}</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 rounded-[28px] border border-white/10 bg-slate-950/60 p-5">
              <h2 className="text-xl font-semibold text-white">Host details</h2>
              <div className="mt-4">
                <HostCard host={party.host} />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Status</p>
                    <p className="mt-2 text-lg font-semibold text-white">{party.isPublic ? "Open to public" : "Private event"}</p>
                  </div>
                  <ShieldCheck className="h-6 w-6 text-violet-300" />
                </div>
                <JoinButton partyId={party.id} status={party.joinStatus} />
                <p className="text-sm text-slate-300">Public guests only see the general area until they are approved.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <h3 className="text-lg font-semibold text-white">Private information</h3>
                <p className="mt-3 text-sm text-slate-300">Only approved guests can see the exact address and private notes for this event.</p>
                <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300">
                  <p>General location: {party.city}, {party.area}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.15em] text-slate-400">Private access: Host approval required</p>
                </div>
              </CardContent>
            </Card>
            <Link href="/discover">
              <Button variant="secondary" className="w-full">Back to discover</Button>
            </Link>
          </div>
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
