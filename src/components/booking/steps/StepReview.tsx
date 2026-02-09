import type { BookingData } from "../BookingWizard";
import { serviceTypes, petSizes, periods, extras } from "@/data/content";
import { Dog, Cat, Calendar, MapPin, User, Sparkles } from "lucide-react";

interface StepReviewProps {
  data: BookingData;
  estimate: number;
}

export function StepReview({ data, estimate }: StepReviewProps) {
  const getServiceLabel = () => {
    return serviceTypes.find((s) => s.id === data.serviceType)?.label || data.serviceType;
  };

  const getPetTypeLabel = () => {
    return data.petType === "cao" ? "Cão" : "Gato";
  };

  const getSizeLabel = () => {
    return petSizes.find((s) => s.id === data.petSize)?.label || data.petSize;
  };

  const getPeriodLabel = () => {
    return periods.find((p) => p.id === data.preferredPeriod)?.label || data.preferredPeriod;
  };

  const getExtrasLabels = () => {
    return data.selectedExtras
      .map((id) => extras.find((e) => e.id === id)?.name)
      .filter(Boolean);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const PetIcon = data.petType === "gato" ? Cat : Dog;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Revise seu agendamento
        </h3>
        <p className="text-muted-foreground text-sm">
          Confira os dados antes de enviar pelo WhatsApp
        </p>
      </div>

      <div className="space-y-4">
        {/* Service */}
        <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
          <Sparkles className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Serviço</p>
            <p className="font-semibold text-foreground">{getServiceLabel()}</p>
          </div>
        </div>

        {/* Pet */}
        <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
          <PetIcon className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Pet</p>
            <p className="font-semibold text-foreground">
              {getPetTypeLabel()} • Porte {getSizeLabel()}
              {data.petBreed && ` • ${data.petBreed}`}
            </p>
          </div>
        </div>

        {/* Extras */}
        {data.selectedExtras.length > 0 && (
          <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
            <Sparkles className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Extras</p>
              <p className="font-semibold text-foreground">
                {getExtrasLabels().join(", ")}
              </p>
            </div>
          </div>
        )}

        {/* Date */}
        <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
          <Calendar className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Data e horário</p>
            <p className="font-semibold text-foreground">
              {formatDate(data.preferredDate)} • {getPeriodLabel()}
              {data.preferredTime && ` (${data.preferredTime})`}
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
          <MapPin className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Bairro</p>
            <p className="font-semibold text-foreground">{data.tutorNeighborhood}</p>
          </div>
        </div>

        {/* Tutor */}
        <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
          <User className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Contato</p>
            <p className="font-semibold text-foreground">
              {data.tutorName} • {data.tutorPhone}
            </p>
          </div>
        </div>

        {/* Observations */}
        {data.observations && (
          <div className="p-4 bg-muted rounded-xl">
            <p className="text-sm text-muted-foreground mb-1">Observações</p>
            <p className="text-foreground text-sm">{data.observations}</p>
          </div>
        )}
      </div>

      {/* Estimate */}
      <div className="p-6 bg-primary/10 rounded-2xl text-center">
        <p className="text-sm text-muted-foreground mb-1">Estimativa de valor</p>
        <p className="text-3xl font-bold text-primary">R$ {estimate}</p>
        <p className="text-xs text-muted-foreground mt-2">
          * Pode variar conforme raça e condição do pelo
        </p>
      </div>
    </div>
  );
}
