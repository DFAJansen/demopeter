import { useEffect, useState } from "react";
import type { AppState } from "../types";

const STORAGE_KEY = "rmt-demo-state-v1";

const defaultState: AppState = {
  screen: "dashboard",
  selectedModuleIds: [],
  insuranceEnabled: false,
  orgSize: null,
  productie: null,
  activeModuleId: null,
  orderMode: null,
  customRisks: [],
  assessments: {},
  currentRiskIndex: 0,
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  function resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  }

  return { state, setState, resetAll };
}
