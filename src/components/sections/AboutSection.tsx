import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { about } from "@/data/content";

export function AboutSection() {
  return (
    <Section id="sobre">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="order-2 lg:order-1 animate-slide-in-left">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl transform -rotate-3" />
            <div className="relative bg-muted rounded-3xl overflow-hidden aspect-[4/3] flex items-center justify-center border-4 border-background shadow-elevated">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🏪</div>
                <p className="text-muted-foreground text-sm">
                  [Imagem: Fachada do PetVida ou equipe]
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2 animate-slide-in-right">
          <SectionHeader
            title={about.title}
            subtitle={about.subtitle}
            centered={false}
          />

          <div className="prose prose-lg text-muted-foreground mb-8 whitespace-pre-line">
            {about.description}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {about.differentials.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex items-center justify-center w-6 h-6 bg-primary/10 text-primary rounded-full shrink-0">
                  <Check className="h-4 w-4" />
                </div>
                <span className="text-sm text-foreground/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
