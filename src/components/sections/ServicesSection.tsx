import { Bath, Scissors, Sparkles, Wand2, Heart, Shield } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { services } from "@/data/content";

const iconMap: Record<string, React.ReactNode> = {
  bath: <Bath className="h-8 w-8" />,
  scissors: <Scissors className="h-8 w-8" />,
  sparkles: <Sparkles className="h-8 w-8" />,
  wand: <Wand2 className="h-8 w-8" />,
  heart: <Heart className="h-8 w-8" />,
  shield: <Shield className="h-8 w-8" />,
};

interface ServicesSectionProps {
  onSelectService?: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleServiceClick = (serviceId: string) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    const element = document.querySelector("#agendamento");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="servicos" variant="muted">
      <SectionHeader
        title="Nossos Serviços"
        subtitle="Cuidados completos para o bem-estar do seu pet, com profissionais qualificados e produtos de alta qualidade"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`group bg-card rounded-2xl p-6 shadow-soft card-hover animate-fade-in-up animation-delay-${Math.min((index + 1) * 100, 400)}`}
          >
            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-2xl mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              {iconMap[service.icon]}
            </div>

            <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
              {service.name}
            </h3>

            <p className="text-muted-foreground text-sm mb-4">
              {service.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-primary font-semibold">{service.price}</span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleServiceClick(service.id)}
                className="text-primary hover:text-primary hover:bg-primary/10"
              >
                Agendar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
