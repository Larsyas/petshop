import { Dog, Cat } from "lucide-react";
import type { BookingData } from "../BookingWizard"; 
import { petSizes } from "@/data/content";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface StepPetInfoProps {
  data: BookingData;
  updateData: (field: keyof BookingData, value: string | string[]) => void;
  errors: Record<string, string>;
}

const petTypes = [
  { id: "cao", label: "Cão", icon: Dog },
  { id: "gato", label: "Gato", icon: Cat },
];

export function StepPetInfo({ data, updateData, errors }: StepPetInfoProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Sobre o seu pet
        </h3>
        <p className="text-muted-foreground text-sm">
          Informe os detalhes do seu amiguinho
        </p>
      </div>

      {/* Pet type */}
      <div className="space-y-3">
        <Label>Tipo de pet *</Label>
        <div className="grid grid-cols-2 gap-3">
          {petTypes.map((pet) => (
            <button
              key={pet.id}
              type="button"
              onClick={() => updateData("petType", pet.id)}
              className={cn(
                "flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all",
                data.petType === pet.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-accent"
              )}
            >
              <pet.icon className="h-6 w-6" />
              <span className="font-medium">{pet.label}</span>
            </button>
          ))}
        </div>
        {errors.petType && (
          <p className="text-destructive text-sm">{errors.petType}</p>
        )}
      </div>

      {/* Pet size */}
      <div className="space-y-3">
        <Label>Porte *</Label>
        <div className="grid grid-cols-3 gap-3">
          {petSizes.map((size) => (
            <button
              key={size.id}
              type="button"
              onClick={() => updateData("petSize", size.id)}
              className={cn(
                "p-4 rounded-xl border-2 text-center transition-all",
                data.petSize === size.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-accent"
              )}
            >
              <span className="block font-medium text-foreground">
                {size.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {size.description}
              </span>
            </button>
          ))}
        </div>
        {errors.petSize && (
          <p className="text-destructive text-sm">{errors.petSize}</p>
        )}
      </div>

      {/* Breed (optional) */}
      <div className="space-y-2">
        <Label htmlFor="petBreed">Raça (opcional)</Label>
        <Input
          id="petBreed"
          placeholder="Ex: Golden Retriever, SRD..."
          value={data.petBreed}
          onChange={(e) => updateData("petBreed", e.target.value)}
        />
      </div>
    </div>
  );
}
