import type { BookingData } from "../BookingWizard";
import { extras } from "@/data/content";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface StepExtrasProps {
  data: BookingData;
  updateData: (field: keyof BookingData, value: string | string[]) => void;
}

export function StepExtras({ data, updateData }: StepExtrasProps) {
  const toggleExtra = (extraId: string) => {
    const current = data.selectedExtras;
    const updated = current.includes(extraId)
      ? current.filter((id) => id !== extraId)
      : [...current, extraId];
    updateData("selectedExtras", updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Serviços extras
        </h3>
        <p className="text-muted-foreground text-sm">
          Adicione serviços complementares (opcional)
        </p>
      </div>

      <div className="space-y-3">
        {extras.map((extra) => (
          <label
            key={extra.id}
            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
              data.selectedExtras.includes(extra.id)
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-accent"
            }`}
          >
            <div className="flex items-center gap-3">
              <Checkbox
                checked={data.selectedExtras.includes(extra.id)}
                onCheckedChange={() => toggleExtra(extra.id)}
              />
              <span className="font-medium text-foreground">{extra.name}</span>
            </div>
            <span className="text-primary font-semibold">
              + R$ {extra.price}
            </span>
          </label>
        ))}
      </div>

      {data.selectedExtras.length === 0 && (
        <p className="text-muted-foreground text-sm text-center py-4">
          Nenhum extra selecionado. Você pode pular esta etapa.
        </p>
      )}
    </div>
  );
}
