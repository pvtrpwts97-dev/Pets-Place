import Link from "next/link";
import { ProgressThermometer } from "./ProgressThermometer";
import type { Fundraiser } from "@/types/database";

export function FundraiserCard({ fundraiser }: { fundraiser: Fundraiser }) {
  return (
    <Link href={`/fundraisers/${fundraiser.id}`} className="kennel-card block">
      <div className="h-40 w-full bg-purple/10">
        {fundraiser.photos[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={fundraiser.photos[0]}
            alt={fundraiser.animal_name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-body text-sm text-ink/40">
            No photo yet
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-heading text-lg text-ink">{fundraiser.animal_name}</h3>
        {fundraiser.clinic_name && (
          <p className="font-body text-sm text-ink/60">{fundraiser.clinic_name}</p>
        )}
        <div className="mt-3">
          <ProgressThermometer
            raised={fundraiser.amount_raised}
            goal={fundraiser.goal_amount}
          />
        </div>
      </div>
    </Link>
  );
}
