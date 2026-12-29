"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Modal } from "@/components/modal";
import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";
import { PartyGrid } from "@/components/party-grid";
import { ProfileAvatar } from "@/components/profile-avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { demoParties } from "@/lib/demo-data";
import type { Profile } from "@/lib/types";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch("/api/profile");
        if (response.status === 401) {
          router.replace("/auth");
          return;
        }

        const result = await response.json();
        if (!response.ok) {
          setErrorMessage(result.error ?? "Could not load your profile.");
          return;
        }
        setProfile(result.profile as Profile);
      } catch {
        setErrorMessage("Could not reach the app server.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadProfile();
  }, [router]);

  async function saveProfile(formData: FormData) {
    const values = {
      fullName: String(formData.get("fullName") ?? "").trim(),
      username: String(formData.get("username") ?? "").trim().toLowerCase(),
      avatarUrl: String(formData.get("avatarUrl") ?? "").trim(),
      bio: String(formData.get("bio") ?? "").trim(),
      city: String(formData.get("city") ?? "").trim(),
    };

    setErrorMessage("");
    setSuccessMessage("");

    if (!values.fullName || !/^[a-z0-9_]{3,24}$/.test(values.username)) {
      setErrorMessage("Enter your name and a username with 3–24 letters, numbers, or underscores.");
      return;
    }
    if (values.avatarUrl && !URL.canParse(values.avatarUrl)) {
      setErrorMessage("Enter a valid profile photo URL.");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        setErrorMessage(result.error ?? "Could not save your profile.");
        return;
      }

      setProfile((current) => current ? { ...current, ...result.profile } : result.profile);
      setSuccessMessage("Profile updated.");
      setIsEditOpen(false);
    } catch {
      setErrorMessage("Could not reach the app server.");
    } finally {
      setIsSaving(false);
    }
  }

  async function signOut() {
    setIsSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/auth");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-[30px] border border-white/10 bg-slate-950/60 p-6 sm:p-8">
          {isLoading ? (
            <p role="status" className="text-sm text-slate-300">Loading profile...</p>
          ) : profile ? (
            <>
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <ProfileAvatar src={profile.avatarUrl} name={profile.fullName} size="lg" />
                  <div>
                    <h1 className="text-3xl font-semibold text-white">{profile.fullName}</h1>
                    <p className="text-slate-400">@{profile.username}</p>
                    <p className="mt-2 text-sm text-slate-300">{profile.city}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setErrorMessage("");
                      setIsEditOpen(true);
                    }}
                  >
                    Edit profile
                  </Button>
                  <Button variant="outline" onClick={signOut} disabled={isSigningOut}>
                    {isSigningOut ? "Signing out..." : "Sign out"}
                  </Button>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-slate-300">{profile.bio}</p>
              {successMessage ? <p role="status" className="mt-3 text-sm text-emerald-300">{successMessage}</p> : null}
            </>
          ) : (
            <p role="alert" className="text-sm text-rose-300">{errorMessage || "Profile is unavailable."}</p>
          )}

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Hosted</p>
              <p className="mt-2 text-2xl font-semibold text-white">5</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Upcoming</p>
              <p className="mt-2 text-2xl font-semibold text-white">3</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Approved guests</p>
              <p className="mt-2 text-2xl font-semibold text-white">246</p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold text-white">Upcoming public parties</h2>
          <PartyGrid parties={demoParties.slice(0, 2)} />
        </div>
      </main>
      <MobileNavbar />

      <Modal
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        title="Edit profile"
        description="Update the details people see on your profile."
      >
        {profile ? (
          <form action={saveProfile} className="space-y-4">
            <label className="block space-y-2 text-sm text-slate-200">
              Full name
              <Input name="fullName" defaultValue={profile.fullName} maxLength={120} required />
            </label>
            <label className="block space-y-2 text-sm text-slate-200">
              Username
              <Input name="username" defaultValue={profile.username} maxLength={24} required />
            </label>
            <label className="block space-y-2 text-sm text-slate-200">
              Profile photo URL
              <Input name="avatarUrl" type="url" defaultValue={profile.avatarUrl} placeholder="https://..." />
            </label>
            <label className="block space-y-2 text-sm text-slate-200">
              City
              <Input name="city" defaultValue={profile.city} maxLength={100} />
            </label>
            <label className="block space-y-2 text-sm text-slate-200">
              Bio
              <Textarea name="bio" defaultValue={profile.bio} maxLength={300} />
            </label>
            {errorMessage ? <p role="alert" className="text-sm text-rose-300">{errorMessage}</p> : null}
            <Button type="submit" className="w-full" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save changes"}
            </Button>
          </form>
        ) : null}
      </Modal>
    </div>
  );
}
