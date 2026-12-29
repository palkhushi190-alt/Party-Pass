import { EmptyState } from "@/components/empty-state";
import { PartyCard } from "@/components/party-card";
import type { Party } from "@/lib/types";

export function PartyGrid({ parties }: { parties: Party[] }) {
  if (!parties.length) {
    return (
      <EmptyState
        title="No parties found"
        description="Try changing your filters or explore another location."
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {parties.map((party) => (
        <PartyCard key={party.id} party={party} />
      ))}
    </div>
  );
}
