"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AuthMode = "signin" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("fullName") ?? "").trim();
    const username = String(formData.get("username") ?? "").trim().toLowerCase();
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/auth/${mode === "signup" ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, fullName, username }),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error ?? "Could not sign in. Please try again.");
      } else {
        router.replace("/profile");
        router.refresh();
      }
    } catch {
      setMessage("Could not reach the app server. Check that the app is running and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const isSignUp = mode === "signup";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070b17] px-4 py-12 text-white">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70 shadow-2xl shadow-violet-950/30 lg:grid-cols-2">
        <div className="hidden bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.22),_transparent_35%),linear-gradient(135deg,#111827,#0f172a)] p-10 lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-violet-200">
              PartyPass
            </div>
            <h1 className="text-4xl font-black text-white">Find your people. Get approved. Make memories.</h1>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200">
            <div className="flex items-center gap-2 font-medium text-violet-100">
              <Sparkles className="h-4 w-4" />
              Smart guest approvals
            </div>
            <p className="mt-2 text-slate-300">Hosts can approve guests in minutes, while members unlock private event details only after they are admitted.</p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-violet-200">{isSignUp ? "Join the guest list" : "Welcome back"}</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">{isSignUp ? "Create account" : "Sign in"}</h2>
            </div>
            <Link href="/" className="text-sm text-slate-300">Back home</Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp ? (
              <>
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-sm font-medium text-slate-200">Full name</label>
                  <Input id="fullName" name="fullName" autoComplete="name" required maxLength={80} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="username" className="text-sm font-medium text-slate-200">Username</label>
                  <Input id="username" name="username" autoComplete="username" pattern="[a-zA-Z0-9_]{3,24}" title="Use 3 to 24 letters, numbers, or underscores." required />
                </div>
              </>
            ) : null}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-200">Email</label>
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-slate-200">Password</label>
              <Input id="password" name="password" type="password" autoComplete={isSignUp ? "new-password" : "current-password"} minLength={8} required />
            </div>
            {message ? <p role="status" className="text-sm text-amber-200">{message}</p> : null}
            <Button className="w-full" size="lg" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : isSignUp ? "Create account" : "Continue"}
              {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-400">
            Demo accounts are stored in this app session.
          </p>
          <p className="mt-5 text-center text-sm text-slate-400">
            {isSignUp ? "Already have an account?" : "Need an account?"}{" "}
            <button
              type="button"
              className="font-medium text-violet-200 hover:text-white"
              onClick={() => {
                setMessage("");
                setMode(isSignUp ? "signin" : "signup");
              }}
            >
              {isSignUp ? "Sign in" : "Create account"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}
