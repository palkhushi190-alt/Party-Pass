import Link from "next/link";

import { GuestList } from "@/components/guest-list";
import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";
import { ProfileAvatar } from "@/components/profile-avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { demoJoinRequests, demoParties, demoProfiles } from "@/lib/demo-data";

export default function HostDashboardPage({ params }: { params: { partyId: string } }) {
  const party = demoParties.find((item) => item.id === params.partyId) ?? demoParties[0];

  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-violet-200">Host dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">{party.title}</h1>
          </div>
          <Link href="/my-parties">
            <Button variant="secondary">Back to my parties</Button>
          </Link>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Approved</p>
              <p className="mt-2 text-2xl font-semibold text-white">{party.guestCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Pending</p>
              <p className="mt-2 text-2xl font-semibold text-white">{demoJoinRequests.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Capacity</p>
              <p className="mt-2 text-2xl font-semibold text-white">{party.maxGuests}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[30px] border border-white/10 bg-slate-950/60 p-5">
            <h2 className="text-xl font-semibold text-white">Requests</h2>
            <div className="mt-4 space-y-4">
              {demoJoinRequests.map((request) => (
                <div key={request.id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <div className="flex items-center gap-3">
                    <ProfileAvatar src={request.user.avatarUrl} name={request.user.fullName} size="sm" />
                    <div>
                      <p className="font-medium text-white">{request.user.fullName}</p>
                      <p className="text-sm text-slate-400">@{request.user.username}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{request.message}</p>
                  <div className="mt-4 flex gap-3">
                    <Button size="sm">Approve</Button>
                    <Button size="sm" variant="secondary">Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-slate-950/60 p-5">
            <h2 className="text-xl font-semibold text-white">Approved guests</h2>
            <div className="mt-4">
              <GuestList guests={demoProfiles.slice(0, 3)} />
            </div>
          </div>
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
