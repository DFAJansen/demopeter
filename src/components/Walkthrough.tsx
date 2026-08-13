import { getModule } from "../data/modules";
import { buildRisksForModule, orderRisks } from "../lib/risk";
import type { Assessment, AppState, OrderMode, Risk } from "../types";
import { Button } from "./Button";
import { RiskCard } from "./RiskCard";
import { AddCustomRisk } from "./AddCustomRisk";

interface WalkthroughProps {
  state: AppState;
  setState: (updater: (prev: AppState) => AppState) => void;
}

const orderOptions: { id: OrderMode; label: string; hint: string }[] = [
  {
    id: "kans",
    label: "Meest waarschijnlijke risico eerst",
    hint: "Begin met risico's die het vaakst voorkomen.",
  },
  {
    id: "impact",
    label: "Meest rampzalige risico eerst",
    hint: "Begin met risico's met de grootste mogelijke impact.",
  },
  {
    id: "willekeurig",
    label: "Willekeurige volgorde",
    hint: "Doorloop alle risico's in willekeurige volgorde.",
  },
];

export function Walkthrough({ state, setState }: WalkthroughProps) {
  const activeModule = state.activeModuleId
    ? getModule(state.activeModuleId)
    : undefined;

  if (!activeModule) return null;

  if (!state.orderMode) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16">
        <p className="text-accent font-medium mb-2 text-sm uppercase tracking-wide">
          {activeModule.title}
        </p>
        <h1 className="font-display text-4xl text-heading mb-8">
          Hoe wilt u deze module doorlopen?
        </h1>
        <div className="flex flex-col gap-4">
          {orderOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  orderMode: opt.id,
                  currentRiskIndex: 0,
                }))
              }
              className="text-left bg-surface-soft hover:bg-surface-muted rounded-3xl p-6 transition-colors cursor-pointer"
            >
              <p className="font-semibold text-heading mb-1">{opt.label}</p>
              <p className="text-sm text-black/60">{opt.hint}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const predefined = orderRisks(
    buildRisksForModule(activeModule),
    state.orderMode,
  );
  const custom = state.customRisks.filter(
    (r) => r.moduleId === activeModule.id,
  );
  const allRisks: Risk[] = [...predefined, ...custom];
  const currentRisk = allRisks[state.currentRiskIndex];

  function advance() {
    const nextIndex = state.currentRiskIndex + 1;
    if (nextIndex < allRisks.length) {
      setState((prev) => ({ ...prev, currentRiskIndex: nextIndex }));
      return;
    }
    const currentPos = state.selectedModuleIds.indexOf(activeModule!.id);
    const nextModuleId = state.selectedModuleIds[currentPos + 1];
    if (nextModuleId) {
      setState((prev) => ({
        ...prev,
        activeModuleId: nextModuleId,
        orderMode: null,
        currentRiskIndex: 0,
      }));
    } else {
      setState((prev) => ({ ...prev, screen: "summary" }));
    }
  }

  function saveAssessment(
    riskId: string,
    assessment: Omit<Assessment, "riskId" | "assessedAt">,
  ) {
    setState((prev) => ({
      ...prev,
      assessments: {
        ...prev.assessments,
        [riskId]: { ...assessment, riskId, assessedAt: Date.now() },
      },
    }));
    advance();
  }

  function skipCurrent() {
    if (!currentRisk) return;
    setState((prev) => ({
      ...prev,
      assessments: {
        ...prev.assessments,
        [currentRisk.id]: {
          riskId: currentRisk.id,
          kans: 0,
          omvang: 0,
          score: "laag",
          skipped: true,
          assessedAt: Date.now(),
        },
      },
    }));
    advance();
  }

  function addCustomRisk(
    eventLabel: string,
    causeLabel: string,
    description: string,
  ) {
    const id = `${activeModule!.id}-custom-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      customRisks: [
        ...prev.customRisks,
        {
          id,
          moduleId: activeModule!.id,
          eventLabel,
          causeLabel,
          description,
          custom: true,
        },
      ],
    }));
  }

  if (!currentRisk) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <div className="flex items-center justify-between mb-4">
        <p className="text-accent font-medium text-sm uppercase tracking-wide">
          {activeModule.title}
        </p>
        <p className="text-sm text-black/50">
          Risico {state.currentRiskIndex + 1} van {allRisks.length}
        </p>
      </div>
      <div className="w-full h-1.5 bg-surface-muted rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{
            width: `${((state.currentRiskIndex + 1) / allRisks.length) * 100}%`,
          }}
        />
      </div>

      <RiskCard
        key={currentRisk.id}
        risk={currentRisk}
        insuranceEnabled={state.insuranceEnabled}
        onSkip={skipCurrent}
        onSave={(assessment) => saveAssessment(currentRisk.id, assessment)}
      />

      <div className="mt-8 flex justify-center">
        <AddCustomRisk onAdd={addCustomRisk} />
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          variant="ghost"
          onClick={() => setState((prev) => ({ ...prev, screen: "summary" }))}
        >
          Stoppen en naar samenvatting
        </Button>
      </div>
    </div>
  );
}
