import type { Assessment, Risk } from "../types";
import { scoreColors } from "../lib/risk";

interface RiskMatrixProps {
  items: { assessment: Assessment; risk: Risk }[];
}

export function RiskMatrix({ items }: RiskMatrixProps) {
  const rows = [5, 4, 3, 2, 1];
  const cols = [1, 2, 3, 4, 5];

  return (
    <div className="bg-surface-soft rounded-3xl p-6 md:p-8">
      <div className="flex gap-3">
        <div className="flex flex-col justify-between py-2 pr-1 text-xs text-black/50 font-medium">
          {rows.map((r) => (
            <div key={r} className="h-20 flex items-center">
              {r}
            </div>
          ))}
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-5 gap-1.5">
            {rows.map((omvang) =>
              cols.map((kans) => {
                const cellItems = items.filter(
                  (it) =>
                    it.assessment.kans === kans &&
                    it.assessment.omvang === omvang,
                );
                return (
                  <div
                    key={`${omvang}-${kans}`}
                    className="h-20 rounded-xl bg-white flex flex-wrap content-center justify-center gap-1 p-1.5"
                    title={cellItems
                      .map((it) => it.risk.causeLabel)
                      .join(", ")}
                  >
                    {cellItems.map((it) => (
                      <span
                        key={it.assessment.riskId}
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: scoreColors[it.assessment.score],
                        }}
                      />
                    ))}
                  </div>
                );
              }),
            )}
          </div>
          <div className="flex justify-between mt-2 text-xs text-black/50 font-medium px-1">
            {cols.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between text-xs text-black/50 font-medium mt-1 pl-6">
        <span>Omvang / impact ↑</span>
        <span>Kans →</span>
      </div>
      <div className="flex gap-4 mt-6 flex-wrap">
        {(["laag", "midden", "hoog"] as const).map((s) => (
          <div key={s} className="flex items-center gap-2 text-sm text-black/70">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: scoreColors[s] }}
            />
            <span className="capitalize">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
