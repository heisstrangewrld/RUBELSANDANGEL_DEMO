import type { Metadata } from "next";
import { BranchCard } from "@/components/branches/BranchCard";
import { getActiveBranches } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Our Lagos Branches",
  description:
    "Visit Rubels and Angels across five Lagos locations: Surulere, Akoka, Festac, Ajao Estate, and Ikeja.",
};

export const dynamic = "force-dynamic";

export default async function BranchesPage() {
  const branches = await getActiveBranches();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
          Five Lagos Locations
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#FFF8EF] sm:text-4xl">
          Find a Branch Near You
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A89F94]">
          All five Rubels and Angels branches serve the same full menu at the
          same prices. Select your nearest location for directions or WhatsApp
          ordering.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {branches.map((branch) => (
          <BranchCard key={branch.id} branch={branch} />
        ))}
      </div>
    </div>
  );
}

