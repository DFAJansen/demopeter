import type { ModuleMeta } from "../types";

interface ModuleCardProps {
  module: ModuleMeta;
  selected: boolean;
  recommended: boolean;
  onToggle: () => void;
}

export function ModuleCard({
  module,
  selected,
  recommended,
  onToggle,
}: ModuleCardProps) {
  const clickable = module.fullyBuilt;

  return (
    <button
      type="button"
      disabled={!clickable}
      onClick={onToggle}
      className={`text-left rounded-3xl p-5 transition-colors border-2 ${
        clickable ? "cursor-pointer" : "cursor-default"
      } ${
        selected
          ? "border-primary bg-[#eef2ff]"
          : recommended
            ? "border-accent/40 bg-surface-soft"
            : "border-transparent bg-surface-soft"
      } ${clickable ? "hover:border-primary/60" : "opacity-70"}`}
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="font-semibold text-[17px] text-heading">
          {module.title}
        </h3>
        {selected && (
          <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
            ✓
          </span>
        )}
      </div>
      <p className="text-sm text-black/70 leading-snug mb-3">
        {module.description}
      </p>
      <div className="flex items-center gap-2 flex-wrap">
        {!module.fullyBuilt && (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-muted text-black/60">
            Binnenkort beschikbaar
          </span>
        )}
        {recommended && (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent">
            Aanbevolen
          </span>
        )}
      </div>
    </button>
  );
}
