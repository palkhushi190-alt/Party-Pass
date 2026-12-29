import { notFound } from "next/navigation";

import { PartyGrid } from "@/components/party-grid";
import { ProfileAvatar } from "@/components/profile-avatar";
import { Navbar } from "@/components/navbar";
import { MobileNavbar } from "@/components/mobile-navbar";
import { demoParties, demoProfiles } from "@/lib/demo-data";

export default function PublicProfilePage({ params }: { params: { username: string } }) {
  const profile = demoProfiles.find((item) => item.username === params.username);

  if (!profile) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-[30px] border border-white/10 bg-slate-950/60 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <ProfileAvatar src={profile.avatarUrl} name={profile.fullName} size="lg" />
            <div>
              <h1 className="text-3xl font-semibold text-white">{profile.fullName}</h1>
              <p className="text-slate-400">@{profile.username}</p>
              <p className="mt-2 text-sm text-slate-300">{profile.city}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-slate-300">{profile.bio}</p>
        </div>

        <div className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold text-white">Upcoming public parties</h2>
          <PartyGrid parties={demoParties.filter((party) => party.host.username === profile.username)} />
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
