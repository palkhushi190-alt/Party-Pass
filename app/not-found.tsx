import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070b17] px-4 text-white">
      <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-8 text-center shadow-2xl shadow-violet-950/20">
        <p className="text-xs uppercase tracking-[0.2em] text-violet-200">404</p>
        <h1 className="mt-4 text-4xl font-bold">This party is off the map.</h1>
        <p className="mt-3 text-slate-300">The page you’re looking for doesn’t exist or is not visible to you.</p>
        <Link href="/discover">
          <Button className="mt-6">Explore parties</Button>
        </Link>
      </div>
    </main>
  );
}
