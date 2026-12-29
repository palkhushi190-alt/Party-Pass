"use client";

import { useState } from "react";

import { SearchBar } from "@/components/search-bar";
import { PartyFilters } from "@/components/party-filters";
import { PartyGrid } from "@/components/party-grid";
import { Navbar } from "@/components/navbar";
import { MobileNavbar } from "@/components/mobile-navbar";
import { demoParties } from "@/lib/demo-data";

export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const filteredParties = demoParties.filter((party) =>
    `${party.title} ${party.city} ${party.area} ${party.partyType}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-violet-200">Discover</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Find your next night out</h1>
          </div>
        </div>

        <div className="space-y-6 rounded-[30px] border border-white/10 bg-slate-950/60 p-4 sm:p-6">
          <SearchBar value={search} onChange={setSearch} />
          <PartyFilters />
        </div>

        <div className="mt-8">
          <PartyGrid parties={filteredParties} />
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
