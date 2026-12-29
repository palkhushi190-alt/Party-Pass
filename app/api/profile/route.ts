import { NextResponse } from "next/server";
import { z } from "zod";

import { findUserById, toProfile, updateUser, usernameIsTaken } from "@/lib/demo-auth";
import { getSessionUserId } from "@/lib/session";

const profileSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9_]{3,24}$/),
  avatarUrl: z.union([z.string().url().max(2048), z.literal("")]),
  bio: z.string().trim().max(300),
  city: z.string().trim().max(100),
});

export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Sign in to view your profile." }, { status: 401 });
  }

  const user = findUserById(userId);
  if (!user) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  return NextResponse.json({ profile: toProfile(user) });
}

export async function PATCH(request: Request) {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ error: "Sign in before saving profile changes." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the profile fields and try again." }, { status: 400 });
  }

  const user = findUserById(userId);
  if (!user) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  const { fullName, username, avatarUrl, bio, city } = parsed.data;
  if (usernameIsTaken(username, userId)) {
    return NextResponse.json({ error: "That username is already in use." }, { status: 409 });
  }

  return NextResponse.json({
    profile: updateUser(user, { fullName, username, avatarUrl, bio, city }),
  });
}
