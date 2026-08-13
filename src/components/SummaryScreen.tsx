import { getAllKnownRisks } from "../lib/selectors";
import { scoreColors, scoreLabels } from "../lib/risk";
import type { AppState } from "../types";
import { Button } from "./Button";
import { RiskMatrix } from "./RiskMatrix";

interface SummaryScreenProps {
  state: AppState;
  setState: (updater: (prev: AppState) => AppState) => void;
  onRestart: () => void;
}

export function SummaryScreen({ state, setState, onRestart }: SummaryScreenProps) {
  const knownRisks = getAllKnownRisks(state);

  const assessed = Object.values(state.assessments)
    .filter((a) => !a.skipped)
    .map((assessment) => ({
      assessment,
      risk: knownRisks.get(assessment.riskId),
    }))
    .filter(
      (it): it is { assessment: (typeof it)["assessment"]; risk: NonNullable<(typeof it)["risk"]> } =>
        !!it.risk,
    );

  const actionItems = assessed.filter((it) => it.assessment.actionItem);

  const uninsured = assessed.filter(
    (it) =>
      state.insuranceEnabled &&
      it.assessment.score !== "laag" &&
      it.assessment.insured !== "ja",
  );

  const dateFmt = new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <p className="text-accent font-medium mb-2 text-sm uppercase tracking-wide">
        Samenvatting
      </p>
      <h1 className="font-display text-4xl md:text-5xl text-heading mb-3">
        Resultaat van deze doorloop
      </h1>
      <p className="text-black/70 mb-10 max-w-2xl">
        {assessed.length} risico's beoordeeld, {actionItems.length}{" "}
        actieplan-items toegevoegd.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-display text-heading mb-4">
          Risicomatrix
        </h2>
        <RiskMatrix items={assessed} />
      </section>

      {state.insuranceEnabled && (
        <section className="mb-12">
          <h2 className="text-2xl font-display text-heading mb-1">
            Niet-verzekerde risico's
          </h2>
          <p className="text-black/60 mb-4">
            Risico's met score midden of hoog waarvoor geen verzekering is
            bevestigd.
          </p>
          {uninsured.length === 0 ? (
            <p className="bg-surface-soft rounded-2xl p-5 text-black/60">
              Geen openstaande niet-verzekerde risico's.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {uninsured.map((it) => (
                <div
                  key={it.assessment.riskId}
                  className="bg-[#fdfde6] border-2 border-warn rounded-2xl p-5 flex items-start justify-between gap-4 flex-wrap"
                >
                  <div>
                    <p className="font-semibold text-heading mb-0.5">
                      {it.risk.eventLabel} — {it.risk.causeLabel}
                    </p>
                    <p className="text-sm text-black/60">
                      {it.risk.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: scoreColors[it.assessment.score] }}
                    >
                      {scoreLabels[it.assessment.score]}
                    </span>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-warn/30 text-heading">
                      {it.assessment.insured === "nee"
                        ? "Niet verzekerd"
                        : "Onbekend"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="mb-12">
        <h2 className="text-2xl font-display text-heading mb-4">
          Actieplan
        </h2>
        {actionItems.length === 0 ? (
          <p className="bg-surface-soft rounded-2xl p-5 text-black/60">
            Nog geen actieplan-items toegevoegd.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl bg-surface-soft">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-black/50">
                  <th className="px-5 py-4 font-semibold">Risico</th>
                  <th className="px-5 py-4 font-semibold">Score</th>
                  <th className="px-5 py-4 font-semibold">Verantwoordelijke</th>
                  <th className="px-5 py-4 font-semibold">Termijn</th>
                </tr>
              </thead>
              <tbody>
                {actionItems.map((it) => (
                  <tr
                    key={it.assessment.riskId}
                    className="border-t border-surface-muted"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium">{it.risk.eventLabel}</p>
                      <p className="text-sm text-black/60">
                        {it.risk.causeLabel}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                        style={{
                          backgroundColor: scoreColors[it.assessment.score],
                        }}
                      >
                        {scoreLabels[it.assessment.score]}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {it.assessment.actionItem?.responsible}
                    </td>
                    <td className="px-5 py-4">
                      {it.assessment.actionItem?.deadline
                        ? dateFmt.format(
                            new Date(it.assessment.actionItem.deadline),
                          )
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="flex gap-4 flex-wrap">
        <Button
          variant="secondary"
          onClick={() => setState((prev) => ({ ...prev, screen: "dashboard" }))}
        >
          Terug naar dashboard
        </Button>
        <Button variant="ghost" onClick={onRestart}>
          Nieuwe doorloop starten (reset)
        </Button>
      </div>
    </div>
  );
}
