import Link from "next/link";

import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";
import { PartyCard } from "@/components/party-card";
import { Button } from "@/components/ui/button";
import { demoParties } from "@/lib/demo-data";

export default function MyPartiesPage() {
  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-violet-200">My parties</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Your social calendar</h1>
          </div>
          <Button asChild>
            <Link href="/create-party">Create a party</Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {demoParties.map((party) => (
            <PartyCard key={party.id} party={party} />
          ))}
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
