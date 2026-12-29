import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";

import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";
import { PartyGrid } from "@/components/party-grid";
import { Button } from "@/components/ui/button";
import { demoParties } from "@/lib/demo-data";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <section className="grid gap-8 overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.22),_transparent_35%),radial-gradient(circle_at_right,_rgba(251,146,60,0.18),_transparent_35%),linear-gradient(135deg,#0b1120_0%,#111827_100%)] p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-violet-200">Find your people. Get approved. Make memories.</p>
            <h1 className="max-w-xl text-4xl font-black text-white sm:text-6xl">Your next party is waiting.</h1>
            <p className="mt-5 max-w-lg text-lg text-slate-300">Discover parties, meet new people, and get approved by the host.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/discover">Explore Parties <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button asChild size="lg" variant="secondary"><Link href="/create-party">Host a Party</Link></Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-violet-300" /> Host-approved guest lists</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-300" /> Discover nearby events</span>
            </div>
          </div>
          <div className="relative min-h-64 overflow-hidden rounded-[26px] border border-white/10 sm:min-h-80">
            <img src={demoParties[0].coverImageUrl} alt="Friends enjoying a party" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="text-xs uppercase tracking-[0.16em] text-orange-200">Trending in Mumbai</p>
              <p className="mt-1 text-2xl font-semibold">Rooftop Saturday</p>
              <p className="text-sm text-slate-200">Bandra · 18 guests approved</p>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-violet-200">Curated for you</p>
              <h2 className="mt-2 text-2xl font-semibold">Trending parties</h2>
            </div>
            <Link href="/discover" className="text-sm text-violet-200 hover:text-white">See all</Link>
          </div>
          <PartyGrid parties={demoParties.filter((party) => party.status === "published")} />
        </section>
      </main>
      <MobileNavbar />
    </div>
  );
}
