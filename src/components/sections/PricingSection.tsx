import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { pricingPlans } from "@/data/content";
import { cn } from "@/lib/utils";

interface PricingSectionProps {
  onSelectPlan?: (planId: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const handlePlanClick = (planId: string) => {
    if (onSelectPlan) {
      onSelectPlan(planId);
    }
    const element = document.querySelector("#agendamento");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="planos">
      <SectionHeader
        title="Planos e Preços"
        subtitle="Escolha o pacote ideal para o seu pet. Valores podem variar conforme raça e condição do pelo."
      />

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {pricingPlans.map((plan, index) => (
          <div
            key={plan.id}
            className={cn(
              "relative bg-card rounded-2xl p-6 lg:p-8 transition-all duration-300 animate-fade-in-up",
              plan.featured
                ? "border-2 border-primary shadow-primary scale-105 z-10"
                : "border border-border shadow-soft hover:shadow-lifted hover:-translate-y-1",
              `animation-delay-${(index + 1) * 100}`
            )}
          >
            {plan.featured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                Mais Popular
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                {plan.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {plan.description}
              </p>
              <div className="text-4xl font-bold text-primary mb-1">
                R$ {plan.basePrice.small}
                <span className="text-lg font-normal text-muted-foreground">+</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A partir de (porte pequeno)
              </p>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => handlePlanClick(plan.id)}
              variant={plan.featured ? "default" : "outline"}
              className={cn(
                "w-full",
                plan.featured && "btn-shadow-primary"
              )}
            >
              Agendar este plano
            </Button>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-muted-foreground mt-8">
        * Valores são estimativas. O preço final pode variar de acordo com a raça, tamanho e condição do pelo.
      </p>
    </Section>
  );
}
