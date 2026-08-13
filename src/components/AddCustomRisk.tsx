import { useState } from "react";
import { Button } from "./Button";

interface AddCustomRiskProps {
  onAdd: (eventLabel: string, causeLabel: string, description: string) => void;
}

export function AddCustomRisk({ onAdd }: AddCustomRiskProps) {
  const [open, setOpen] = useState(false);
  const [eventLabel, setEventLabel] = useState("");
  const [causeLabel, setCauseLabel] = useState("");

  function submit() {
    if (!eventLabel.trim() || !causeLabel.trim()) return;
    onAdd(eventLabel.trim(), causeLabel.trim(), causeLabel.trim());
    setEventLabel("");
    setCauseLabel("");
    setOpen(false);
  }

  if (!open) {
    return (
      <Button variant="ghost" onClick={() => setOpen(true)}>
        + Eigen risico toevoegen
      </Button>
    );
  }

  return (
    <div className="bg-surface-muted rounded-2xl p-5 w-full">
      <p className="font-semibold text-sm text-heading mb-3">
        Eigen risico toevoegen aan deze module
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm text-black/60 mb-1">
            Gebeurtenis
          </label>
          <input
            type="text"
            value={eventLabel}
            onChange={(e) => setEventLabel(e.target.value)}
            placeholder="Bijv. Uitval van een leverancier"
            className="w-full rounded-full px-4 py-2.5 border-2 border-white bg-white focus:border-accent outline-none"
          />
        </div>
        <div>
          <label className="block text-sm text-black/60 mb-1">Oorzaak</label>
          <input
            type="text"
            value={causeLabel}
            onChange={(e) => setCauseLabel(e.target.value)}
            placeholder="Bijv. Geen back-up leverancier beschikbaar"
            className="w-full rounded-full px-4 py-2.5 border-2 border-white bg-white focus:border-accent outline-none"
          />
        </div>
      </div>
      <div className="flex gap-3">
        <Button variant="ghost" onClick={() => setOpen(false)}>
          Annuleren
        </Button>
        <Button
          variant="primary"
          onClick={submit}
          disabled={!eventLabel.trim() || !causeLabel.trim()}
        >
          Toevoegen
        </Button>
      </div>
    </div>
  );
}
