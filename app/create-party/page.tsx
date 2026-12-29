import { CreatePartyForm } from "@/components/create-party-form";
import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";

export default function CreatePartyPage() {
  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-violet-200">Create</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Host your next event</h1>
        </div>

        <div className="rounded-[30px] border border-white/10 bg-slate-950/60 p-5 sm:p-8">
          <CreatePartyForm />
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
