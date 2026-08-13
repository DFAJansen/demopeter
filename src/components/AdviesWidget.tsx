import type { ReactNode } from "react";
import type { OrgSize } from "../types";

interface AdviesWidgetProps {
  orgSize: OrgSize | null;
  productie: boolean | null;
  onOrgSize: (size: OrgSize) => void;
  onProductie: (value: boolean) => void;
}

const sizes: { id: OrgSize; label: string }[] = [
  { id: "klein", label: "Klein" },
  { id: "middelgroot", label: "Middelgroot" },
  { id: "groot", label: "Groot" },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full py-2.5 px-5 text-sm font-medium border-2 transition-colors cursor-pointer ${
        active
          ? "bg-primary border-primary text-white"
          : "bg-white border-surface-muted text-black/70 hover:border-primary/50"
      }`}
    >
      {children}
    </button>
  );
}

export function AdviesWidget({
  orgSize,
  productie,
  onOrgSize,
  onProductie,
}: AdviesWidgetProps) {
  return (
    <div className="bg-surface-soft rounded-3xl p-6 mb-10">
      <h2 className="text-lg font-semibold text-heading mb-1">
        Advies op maat
      </h2>
      <p className="text-sm text-black/70 mb-5">
        Kies de grootte van uw organisatie en of u productie heeft — wij
        markeren de meest relevante modules.
      </p>
      <div className="flex flex-wrap gap-3 mb-4">
        {sizes.map((s) => (
          <Chip
            key={s.id}
            active={orgSize === s.id}
            onClick={() => onOrgSize(s.id)}
          >
            {s.label}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <Chip active={productie === true} onClick={() => onProductie(true)}>
          Met productie
        </Chip>
        <Chip active={productie === false} onClick={() => onProductie(false)}>
          Geen productie
        </Chip>
      </div>
    </div>
  );
}
