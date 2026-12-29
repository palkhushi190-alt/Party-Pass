export type PartyType =
  | "House Party"
  | "Birthday"
  | "Rooftop"
  | "Club Night"
  | "Dinner"
  | "Beach Party"
  | "Pool Party"
  | "College Party"
  | "Game Night"
  | "Other";

export type PartyStatus = "draft" | "published" | "cancelled" | "completed";
export type JoinStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface Profile {
  id: string;
  fullName: string;
  username: string;
  avatarUrl: string;
  bio: string;
  city: string;
  dateOfBirth: string;
  createdAt: string;
}

export interface Party {
  id: string;
  title: string;
  description: string;
  partyType: PartyType;
  coverImageUrl: string;
  startTime: string;
  endTime: string;
  city: string;
  area: string;
  address: string;
  maxGuests: number;
  minAge: number;
  isPublic: boolean;
  approvalRequired: boolean;
  allowGuestInvites: boolean;
  rules: string;
  status: PartyStatus;
  host: Profile;
  guestCount: number;
  isApproved: boolean;
  joinStatus?: JoinStatus;
}

export interface JoinRequest {
  id: string;
  partyId: string;
  user: Profile;
  message: string;
  status: JoinStatus;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: "host" | "guest" | "system";
  title: string;
  message: string;
  partyId?: string;
  joinRequestId?: string;
  isRead: boolean;
  createdAt: string;
}
