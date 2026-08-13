import type { ModuleMeta, Risk, RiskScore, OrderMode } from "../types";

export function buildRisksForModule(module: ModuleMeta): Risk[] {
  if (!module.events) return [];
  const risks: Risk[] = [];
  for (const event of module.events) {
    for (const cause of event.causes) {
      risks.push({
        id: `${module.id}-${event.id}-${cause.id}`,
        moduleId: module.id,
        eventLabel: event.label,
        causeLabel: cause.label,
        description: cause.description,
      });
    }
  }
  return risks;
}

export function computeScore(kans: number, omvang: number): RiskScore {
  const raw = kans * omvang;
  if (raw <= 6) return "laag";
  if (raw <= 14) return "midden";
  return "hoog";
}

export const scoreLabels: Record<RiskScore, string> = {
  laag: "Laag",
  midden: "Midden",
  hoog: "Hoog",
};

export const scoreColors: Record<RiskScore, string> = {
  laag: "var(--color-risk-low)",
  midden: "var(--color-risk-mid)",
  hoog: "var(--color-risk-high)",
};

function hashToRange(input: string, salt: string): number {
  let hash = 0;
  const str = salt + input;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return (Math.abs(hash) % 5) + 1;
}

/**
 * Volgorde vóór beoordeling is gebaseerd op een vaste, deterministische
 * inschatting per risico (geen echte AI/statistiek) — puur om de gekozen
 * doorloopvolgorde in de demo zichtbaar te maken.
 */
export function orderRisks(risks: Risk[], mode: OrderMode): Risk[] {
  const copy = [...risks];
  if (mode === "kans") {
    return copy.sort(
      (a, b) => hashToRange(b.id, "kans") - hashToRange(a.id, "kans"),
    );
  }
  if (mode === "impact") {
    return copy.sort(
      (a, b) => hashToRange(b.id, "omvang") - hashToRange(a.id, "omvang"),
    );
  }
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const kansLabels = [
  "Zeer onwaarschijnlijk",
  "Onwaarschijnlijk",
  "Mogelijk",
  "Waarschijnlijk",
  "Zeer waarschijnlijk",
];

export const omvangLabels = [
  "Verwaarloosbaar",
  "Beperkt",
  "Merkbaar",
  "Ernstig",
  "Catastrofaal",
];
