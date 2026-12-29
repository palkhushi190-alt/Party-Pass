import Link from "next/link";

import { Button } from "@/components/ui/button";

interface JoinButtonProps {
  partyId: string;
  status?: "pending" | "approved" | "rejected" | "cancelled";
}

export function JoinButton({ partyId, status }: JoinButtonProps) {
  if (status === "approved") {
    return <Button variant="secondary" className="w-full">You’re Approved 🎉</Button>;
  }

  if (status === "pending") {
    return <Button variant="secondary" className="w-full">Request Pending</Button>;
  }

  if (status === "rejected") {
    return <Button variant="secondary" className="w-full">Request Declined</Button>;
  }

  return (
    <Link href={`/party/${partyId}`}>
      <Button className="w-full">Request to Join</Button>
    </Link>
  );
}
