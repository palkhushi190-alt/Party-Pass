import { NextResponse } from "next/server";
import { z } from "zod";

import { createUser, findUserByEmail, usernameIsTaken } from "@/lib/demo-auth";
import { createUserSession } from "@/lib/session";

const signupSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
  fullName: z.string().trim().min(1).max(120),
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9_]{3,24}$/),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Check your name, username, email, and password." }, { status: 400 });
  }

  const { email, password, fullName, username } = parsed.data;
  if (findUserByEmail(email) || usernameIsTaken(username)) {
    return NextResponse.json({ error: "That email or username is already in use." }, { status: 409 });
  }

  const user = await createUser({ email, password, fullName, username });
  await createUserSession(user.id);
  return NextResponse.json({ ok: true }, { status: 201 });
}
