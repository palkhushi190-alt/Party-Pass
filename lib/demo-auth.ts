import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";

import { demoProfiles } from "@/lib/demo-data";
import type { Profile } from "@/lib/types";

interface DemoUser extends Profile {
  email: string;
  passwordHash: string;
}

const demoPasswordHash = bcrypt.hashSync("password123", 10);

const users: DemoUser[] = demoProfiles.map((profile, index) => ({
  ...profile,
  email: index === 0 ? "alex@example.com" : `${profile.username}@example.com`,
  passwordHash: demoPasswordHash,
}));

export function findUserByEmail(email: string) {
  return users.find((user) => user.email === email.toLowerCase());
}

export function findUserById(id: string) {
  return users.find((user) => user.id === id);
}

export function usernameIsTaken(username: string, exceptUserId?: string) {
  return users.some(
    (user) => user.id !== exceptUserId && user.username === username.toLowerCase(),
  );
}

export async function createUser(input: {
  email: string;
  password: string;
  fullName: string;
  username: string;
}) {
  const user: DemoUser = {
    id: randomUUID(),
    email: input.email.toLowerCase(),
    passwordHash: await bcrypt.hash(input.password, 12),
    fullName: input.fullName,
    username: input.username.toLowerCase(),
    avatarUrl: "",
    bio: "",
    city: "",
    dateOfBirth: "",
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  return user;
}

export function toProfile(user: DemoUser): Profile {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    city: user.city,
    dateOfBirth: user.dateOfBirth,
    createdAt: user.createdAt,
  };
}

export function updateUser(
  user: DemoUser,
  changes: Pick<Profile, "fullName" | "username" | "avatarUrl" | "bio" | "city">,
) {
  Object.assign(user, changes);
  return toProfile(user);
}