import type { BookingData } from "../BookingWizard";
import { serviceTypes } from "@/data/content";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface StepServiceTypeProps {
  data: BookingData;
  updateData: (field: keyof BookingData, value: string | string[]) => void;
  errors: Record<string, string>;
}

export function StepServiceType({ data, updateData, errors }: StepServiceTypeProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Qual serviço você deseja?
        </h3>
        <p className="text-muted-foreground text-sm">
          Selecione o tipo de atendimento para seu pet
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {serviceTypes.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => updateData("serviceType", service.id)}
            className={cn(
              "p-4 rounded-xl border-2 text-left transition-all",
              data.serviceType === service.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-accent"
            )}
          >
            <span className="font-medium text-foreground">{service.label}</span>
          </button>
        ))}
      </div>

      {errors.serviceType && (
        <p className="text-destructive text-sm">{errors.serviceType}</p>
      )}
    </div>
  );
}
