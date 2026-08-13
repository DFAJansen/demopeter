import { getModule } from "../data/modules";
import { buildRisksForModule } from "./risk";
import type { AppState, Risk } from "../types";

export function getAllKnownRisks(state: AppState): Map<string, Risk> {
  const map = new Map<string, Risk>();
  for (const moduleId of state.selectedModuleIds) {
    const module = getModule(moduleId);
    if (!module) continue;
    for (const risk of buildRisksForModule(module)) {
      map.set(risk.id, risk);
    }
  }
  for (const risk of state.customRisks) {
    map.set(risk.id, risk);
  }
  return map;
}
