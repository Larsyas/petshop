import type { BookingData } from "../BookingWizard";
import { periods } from "@/data/content";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface StepDateTimeProps {
  data: BookingData;
  updateData: (field: keyof BookingData, value: string | string[]) => void;
  errors: Record<string, string>;
}

export function StepDateTime({ data, updateData, errors }: StepDateTimeProps) {
  // Get tomorrow's date as minimum
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Quando você prefere?
        </h3>
        <p className="text-muted-foreground text-sm">
          Escolha a data e período de sua preferência
        </p>
      </div>

      {/* Date picker */}
      <div className="space-y-2">
        <Label htmlFor="preferredDate">Data preferida *</Label>
        <Input
          id="preferredDate"
          type="date"
          min={minDate}
          value={data.preferredDate}
          onChange={(e) => updateData("preferredDate", e.target.value)}
          className="w-full"
        />
        {errors.preferredDate && (
          <p className="text-destructive text-sm">{errors.preferredDate}</p>
        )}
      </div>

      {/* Period selection */}
      <div className="space-y-3">
        <Label>Período *</Label>
        <div className="grid grid-cols-3 gap-3">
          {periods.map((period) => (
            <button
              key={period.id}
              type="button"
              onClick={() => updateData("preferredPeriod", period.id)}
              className={cn(
                "p-4 rounded-xl border-2 text-center transition-all",
                data.preferredPeriod === period.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-accent"
              )}
            >
              <span className="block font-medium text-foreground">
                {period.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {period.time}
              </span>
            </button>
          ))}
        </div>
        {errors.preferredPeriod && (
          <p className="text-destructive text-sm">{errors.preferredPeriod}</p>
        )}
      </div>

      {/* Preferred time (optional) */}
      <div className="space-y-2">
        <Label htmlFor="preferredTime">Horário específico (opcional)</Label>
        <Input
          id="preferredTime"
          type="time"
          value={data.preferredTime}
          onChange={(e) => updateData("preferredTime", e.target.value)}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground">
          Se tiver um horário específico em mente, informe aqui
        </p>
      </div>
    </div>
  );
}
