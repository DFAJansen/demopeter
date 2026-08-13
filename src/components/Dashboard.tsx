import { modules, getAdvies } from "../data/modules";
import type { AppState, ModuleId } from "../types";
import { ModuleCard } from "./ModuleCard";
import { AdviesWidget } from "./AdviesWidget";
import { Button } from "./Button";

interface DashboardProps {
  state: AppState;
  setState: (updater: (prev: AppState) => AppState) => void;
}

export function Dashboard({ state, setState }: DashboardProps) {
  const recommended = getAdvies(state.orgSize, state.productie);

  function toggleModule(id: ModuleId) {
    setState((prev) => {
      const isSelected = prev.selectedModuleIds.includes(id);
      return {
        ...prev,
        selectedModuleIds: isSelected
          ? prev.selectedModuleIds.filter((m) => m !== id)
          : [...prev.selectedModuleIds, id],
      };
    });
  }

  function startFlow() {
    if (state.selectedModuleIds.length === 0) return;
    setState((prev) => ({
      ...prev,
      screen: "walkthrough",
      activeModuleId: prev.selectedModuleIds[0],
      orderMode: null,
      currentRiskIndex: 0,
    }));
  }

  const hasSelection = state.selectedModuleIds.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <header className="mb-12">
        <p className="text-accent font-medium mb-3 tracking-wide text-sm uppercase">
          RiskManagementTool
        </p>
        <h1 className="font-display text-[44px] md:text-[60px] leading-[1.05] text-heading mb-4">
          Breng de risico's van uw organisatie in kaart
        </h1>
        <p className="text-black/70 max-w-2xl text-lg">
          Loop periodiek door de relevante risicomodules, beoordeel per
          risico de kans en omvang, en kom tot een concreet actieplan met
          verantwoordelijke en termijn.
        </p>
      </header>

      <AdviesWidget
        orgSize={state.orgSize}
        productie={state.productie}
        onOrgSize={(size) =>
          setState((prev) => ({ ...prev, orgSize: size }))
        }
        onProductie={(value) =>
          setState((prev) => ({ ...prev, productie: value }))
        }
      />

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-display text-heading">Risicomodules</h2>
        <span className="text-sm text-black/50">
          {state.selectedModuleIds.length} geselecteerd
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {modules.map((m) => (
          <ModuleCard
            key={m.id}
            module={m}
            selected={state.selectedModuleIds.includes(m.id)}
            recommended={recommended.includes(m.id)}
            onToggle={() => m.fullyBuilt && toggleModule(m.id)}
          />
        ))}
      </div>

      <div
        className={`rounded-3xl p-6 mb-10 border-2 transition-colors ${
          state.insuranceEnabled
            ? "border-warn bg-[#fdfde6]"
            : "border-transparent bg-surface-soft"
        }`}
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h3 className="font-semibold text-heading mb-1">
              Verzekeringsmodule
            </h3>
            <p className="text-sm text-black/70 max-w-xl">
              Optioneel, werkt dwars over alle modules heen. Bij elk risico
              met score midden of hoog wordt gecheckt of de organisatie
              hiervoor verzekerd is.
            </p>
          </div>
          <Button
            variant={state.insuranceEnabled ? "warn" : "secondary"}
            onClick={() =>
              setState((prev) => ({
                ...prev,
                insuranceEnabled: !prev.insuranceEnabled,
              }))
            }
          >
            {state.insuranceEnabled ? "Ingeschakeld" : "Inschakelen"}
          </Button>
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          size="lg"
          variant="primary"
          disabled={!hasSelection}
          onClick={startFlow}
        >
          Start doorloop ({state.selectedModuleIds.length} module
          {state.selectedModuleIds.length === 1 ? "" : "s"})
        </Button>
      </div>
    </div>
  );
}
