import Link from "next/link";
import { Compass, Home, Plus, Bell, UserRound } from "lucide-react";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/create-party", label: "Create Party", icon: Plus },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-orange-400 text-lg font-bold text-white shadow-lg shadow-violet-500/20">
            P
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">PartyPass</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Find your people</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-white/5 hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/auth" className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/10 hover:bg-white/10">
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}
