import { useState } from "react";
import type { Assessment, InsuranceStatus, Risk } from "../types";
import { computeScore, kansLabels, omvangLabels, scoreColors, scoreLabels } from "../lib/risk";
import { Button } from "./Button";

interface RiskCardProps {
  risk: Risk;
  insuranceEnabled: boolean;
  onSkip: () => void;
  onSave: (assessment: Omit<Assessment, "riskId" | "assessedAt">) => void;
}

export function RiskCard({
  risk,
  insuranceEnabled,
  onSkip,
  onSave,
}: RiskCardProps) {
  const [kans, setKans] = useState(3);
  const [omvang, setOmvang] = useState(3);
  const [insured, setInsured] = useState<InsuranceStatus | undefined>(
    undefined,
  );
  const [showActionPlan, setShowActionPlan] = useState(false);
  const [responsible, setResponsible] = useState("");
  const [deadline, setDeadline] = useState("");

  const score = computeScore(kans, omvang);
  const needsInsuranceCheck = insuranceEnabled && score !== "laag";
  const canConfirmActionPlan = responsible.trim() !== "" && deadline !== "";

  function baseAssessment(): Omit<Assessment, "riskId" | "assessedAt"> {
    return {
      kans,
      omvang,
      score,
      insured: needsInsuranceCheck ? insured : undefined,
    };
  }

  function handleNext() {
    onSave(baseAssessment());
  }

  function handleConfirmActionPlan() {
    onSave({
      ...baseAssessment(),
      actionItem: { responsible: responsible.trim(), deadline },
    });
  }

  return (
    <div className="bg-surface-soft rounded-3xl p-7 md:p-9">
      <p className="text-sm font-semibold text-heading uppercase tracking-wide mb-1">
        {risk.eventLabel}
      </p>
      <h3 className="font-display text-2xl md:text-[28px] text-black mb-2 leading-snug">
        {risk.causeLabel}
      </h3>
      <p className="text-black/70 mb-8">{risk.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-sm text-heading">
              Kans
            </label>
            <span className="text-sm text-black/60">{kansLabels[kans - 1]}</span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={kans}
            onChange={(e) => setKans(Number(e.target.value))}
            className="w-full accent-[#6E91FF]"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-sm text-heading">
              Omvang / impact
            </label>
            <span className="text-sm text-black/60">
              {omvangLabels[omvang - 1]}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={omvang}
            onChange={(e) => setOmvang(Number(e.target.value))}
            className="w-full accent-[#6E91FF]"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm text-black/60">Risicoscore:</span>
        <span
          className="text-sm font-semibold px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: scoreColors[score] }}
        >
          {scoreLabels[score]}
        </span>
      </div>

      {needsInsuranceCheck && (
        <div className="bg-[#fdfde6] border-2 border-warn rounded-2xl p-5 mb-6">
          <p className="font-semibold text-sm text-heading mb-3">
            Is dit risico verzekerd?
          </p>
          <div className="flex gap-2 flex-wrap">
            {(["ja", "nee", "onbekend"] as InsuranceStatus[]).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setInsured(opt)}
                className={`rounded-full py-2 px-4 text-sm font-medium border-2 capitalize transition-colors cursor-pointer ${
                  insured === opt
                    ? "bg-warn border-warn text-ink"
                    : "bg-white border-surface-muted text-black/70"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {showActionPlan && (
        <div className="bg-white rounded-2xl p-5 mb-6 border-2 border-primary/30">
          <p className="font-semibold text-sm text-heading mb-3">
            Actieplan-item
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-black/60 mb-1">
                Verantwoordelijke
              </label>
              <input
                type="text"
                value={responsible}
                onChange={(e) => setResponsible(e.target.value)}
                placeholder="Naam of rol"
                className="w-full rounded-full px-4 py-2.5 border-2 border-surface-muted focus:border-accent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-black/60 mb-1">
                Termijn
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-full px-4 py-2.5 border-2 border-surface-muted focus:border-accent outline-none"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant="ghost" onClick={onSkip}>
          Overslaan
        </Button>
        {!showActionPlan ? (
          <Button variant="secondary" onClick={() => setShowActionPlan(true)}>
            Actieplan-item toevoegen
          </Button>
        ) : (
          <Button
            variant="secondary"
            disabled={!canConfirmActionPlan}
            onClick={handleConfirmActionPlan}
          >
            Bevestigen en volgende
          </Button>
        )}
        <Button
          variant="primary"
          className="ml-auto"
          onClick={handleNext}
          disabled={needsInsuranceCheck && !insured}
        >
          Volgende risico
        </Button>
      </div>
    </div>
  );
}
