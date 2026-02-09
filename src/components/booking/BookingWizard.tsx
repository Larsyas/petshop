import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StepServiceType } from "./steps/StepServiceType";
import { StepPetInfo } from "./steps/StepPetInfo";
import { StepExtras } from "./steps/StepExtras";
import { StepDateTime } from "./steps/StepDateTime";
import { StepTutorInfo } from "./steps/StepTutorInfo";
import { StepReview } from "./steps/StepReview";
import { siteConfig, pricingPlans, extras } from "@/data/content";

export interface BookingData {
  serviceType: string;
  petType: string;
  petSize: string;
  petBreed: string;
  selectedExtras: string[];
  preferredDate: string;
  preferredPeriod: string;
  preferredTime: string;
  tutorName: string;
  tutorPhone: string;
  tutorNeighborhood: string;
  observations: string;
}

const initialData: BookingData = {
  serviceType: "",
  petType: "",
  petSize: "",
  petBreed: "",
  selectedExtras: [],
  preferredDate: "",
  preferredPeriod: "",
  preferredTime: "",
  tutorName: "",
  tutorPhone: "",
  tutorNeighborhood: "",
  observations: "",
};

const steps = [
  { id: 1, title: "Serviço", shortTitle: "Serviço" },
  { id: 2, title: "Pet", shortTitle: "Pet" },
  { id: 3, title: "Extras", shortTitle: "Extras" },
  { id: 4, title: "Data", shortTitle: "Data" },
  { id: 5, title: "Dados", shortTitle: "Dados" },
  { id: 6, title: "Revisão", shortTitle: "Revisar" },
];

interface BookingWizardProps {
  preSelectedService?: string | null;
}

export function BookingWizard({ preSelectedService }: BookingWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (preSelectedService) {
      // Map service/plan IDs to serviceType values
      const serviceMapping: Record<string, string> = {
        "banho": "banho",
        "tosa": "banho-tosa",
        "banho-tosa": "banho-tosa",
        "tosa-tesoura": "tosa-tesoura",
        "spa": "spa-premium",
        "spa-premium": "spa-premium",
        "higienizacao": "higienizacao",
        "banho-basico": "banho",
      };
      
      const mappedService = serviceMapping[preSelectedService] || preSelectedService;
      setBookingData((prev) => ({ ...prev, serviceType: mappedService }));
    }
  }, [preSelectedService]);

  const updateData = (field: keyof BookingData, value: string | string[]) => {
    setBookingData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    switch (currentStep) {
      case 1:
        if (!bookingData.serviceType) {
          newErrors.serviceType = "Selecione um tipo de serviço";
        }
        break;
      case 2:
        if (!bookingData.petType) {
          newErrors.petType = "Selecione o tipo de pet";
        }
        if (!bookingData.petSize) {
          newErrors.petSize = "Selecione o porte";
        }
        break;
      case 4:
        if (!bookingData.preferredDate) {
          newErrors.preferredDate = "Selecione uma data";
        }
        if (!bookingData.preferredPeriod) {
          newErrors.preferredPeriod = "Selecione um período";
        }
        break;
      case 5:
        if (!bookingData.tutorName.trim()) {
          newErrors.tutorName = "Digite seu nome";
        }
        if (!bookingData.tutorPhone.trim()) {
          newErrors.tutorPhone = "Digite seu telefone";
        } else if (bookingData.tutorPhone.replace(/\D/g, "").length < 10) {
          newErrors.tutorPhone = "Telefone inválido";
        }
        if (!bookingData.tutorNeighborhood) {
          newErrors.tutorNeighborhood = "Selecione seu bairro";
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const calculateEstimate = (): number => {
    let total = 0;

    // Base price from service type
    const serviceMapping: Record<string, string> = {
      "banho": "banho-basico",
      "banho-tosa": "banho-tosa",
      "tosa-tesoura": "banho-tosa",
      "spa-premium": "spa-premium",
      "higienizacao": "banho-basico",
      "outro": "banho-basico",
    };

    const planId = serviceMapping[bookingData.serviceType] || "banho-basico";
    const plan = pricingPlans.find((p) => p.id === planId);
    
    if (plan && bookingData.petSize) {
      const sizeKey = bookingData.petSize as keyof typeof plan.basePrice;
      total += plan.basePrice[sizeKey] || plan.basePrice.small;
    }

    // Add extras
    bookingData.selectedExtras.forEach((extraId) => {
      const extra = extras.find((e) => e.id === extraId);
      if (extra) {
        total += extra.price;
      }
    });

    return total;
  };

  const formatWhatsAppMessage = (): string => {
    const serviceLabels: Record<string, string> = {
      "banho": "Banho",
      "banho-tosa": "Banho + Tosa",
      "tosa-tesoura": "Tosa na Tesoura",
      "spa-premium": "Spa Premium",
      "higienizacao": "Higienização",
      "outro": "Outro",
    };

    const petLabels: Record<string, string> = {
      "cao": "Cão",
      "gato": "Gato",
    };

    const sizeLabels: Record<string, string> = {
      "small": "Pequeno",
      "medium": "Médio",
      "large": "Grande",
    };

    const periodLabels: Record<string, string> = {
      "manha": "Manhã",
      "tarde": "Tarde",
      "noite": "Noite",
    };

    const selectedExtrasNames = bookingData.selectedExtras
      .map((id) => extras.find((e) => e.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const formatDate = (dateStr: string) => {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      return date.toLocaleDateString("pt-BR");
    };

    let message = `Olá! Quero agendar.\n\n`;
    message += `• *Serviço:* ${serviceLabels[bookingData.serviceType] || bookingData.serviceType}\n`;
    message += `• *Pet:* ${petLabels[bookingData.petType] || bookingData.petType} | Porte: ${sizeLabels[bookingData.petSize] || bookingData.petSize}`;
    if (bookingData.petBreed) {
      message += ` | Raça: ${bookingData.petBreed}`;
    }
    message += `\n`;
    
    if (selectedExtrasNames) {
      message += `• *Extras:* ${selectedExtrasNames}\n`;
    }
    
    message += `• *Data:* ${formatDate(bookingData.preferredDate)} | Período: ${periodLabels[bookingData.preferredPeriod] || bookingData.preferredPeriod}`;
    if (bookingData.preferredTime) {
      message += ` | Horário preferido: ${bookingData.preferredTime}`;
    }
    message += `\n`;
    
    message += `• *Bairro:* ${bookingData.tutorNeighborhood}\n`;
    
    if (bookingData.observations) {
      message += `• *Observações:* ${bookingData.observations}\n`;
    }
    
    message += `\n💰 *Estimativa:* R$ ${calculateEstimate()} (pode variar por raça/condição do pelo)\n`;
    message += `\nPode me confirmar valores e disponibilidade?`;

    return message;
  };

  const handleSubmit = () => {
    const message = formatWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <Section id="agendamento" variant="accent">
      <SectionHeader
        title="Agende Agora"
        subtitle="Preencha os dados abaixo e confirme seu agendamento pelo WhatsApp"
      />

      <div className="max-w-2xl mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  step.id === currentStep
                    ? "text-primary"
                    : step.id < currentStep
                    ? "text-primary/60"
                    : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-1 transition-colors ${
                    step.id < currentStep
                      ? "bg-primary text-primary-foreground"
                      : step.id === currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id < currentStep ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.id
                  )}
                </div>
                <span className="text-xs hidden sm:block">{step.shortTitle}</span>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step content */}
        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft min-h-[400px]">
          {currentStep === 1 && (
            <StepServiceType
              data={bookingData}
              updateData={updateData}
              errors={errors}
            />
          )}
          {currentStep === 2 && (
            <StepPetInfo
              data={bookingData}
              updateData={updateData}
              errors={errors}
            />
          )}
          {currentStep === 3 && (
            <StepExtras
              data={bookingData}
              updateData={updateData}
            />
          )}
          {currentStep === 4 && (
            <StepDateTime
              data={bookingData}
              updateData={updateData}
              errors={errors}
            />
          )}
          {currentStep === 5 && (
            <StepTutorInfo
              data={bookingData}
              updateData={updateData}
              errors={errors}
            />
          )}
          {currentStep === 6 && (
            <StepReview
              data={bookingData}
              estimate={calculateEstimate()}
            />
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>

            {currentStep < steps.length ? (
              <Button onClick={nextStep} className="btn-shadow-primary">
                Próximo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                className="bg-[#25D366] hover:bg-[#20BD5A] text-white btn-shadow-primary"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Confirmar via WhatsApp
              </Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
