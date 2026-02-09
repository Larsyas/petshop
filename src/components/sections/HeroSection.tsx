import { Clock, Users, Shield, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, highlights } from "@/data/content";
import heroDogImage from "@/assets/hero-dog.jpg";

const iconMap: Record<string, React.ReactNode> = {
  clock: <Clock className="h-6 w-6" />,
  users: <Users className="h-6 w-6" />,
  shield: <Shield className="h-6 w-6" />,
};

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-muted -z-10" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

      <div className="container-custom py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Pet Shop & Banho e Tosa em Itajaí
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
              {siteConfig.slogan.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="text-gradient-primary">
                {siteConfig.slogan.split(" ").slice(2).join(" ")}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              O {siteConfig.name} oferece serviços de banho, tosa e cuidados especiais
              para seu pet com amor e profissionalismo. Agende agora!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => scrollToSection("#agendamento")}
                className="btn-shadow-primary text-lg px-8"
              >
                Agendar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#servicos")}
                className="text-lg px-8"
              >
                Ver Serviços
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in animation-delay-200">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl transform rotate-3" />
              <div className="relative rounded-3xl overflow-hidden aspect-square border-4 border-background shadow-elevated">
                <img
                  src={heroDogImage.src ?? heroDogImage}
                  alt="Cachorro feliz após banho e tosa no PetVida Itajaí"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Highlights cards */}
        <div className="grid sm:grid-cols-3 gap-6 mt-16 md:mt-24">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`bg-card rounded-2xl p-6 shadow-soft card-hover animate-fade-in-up animation-delay-${(index + 1) * 100}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-xl">
                  {iconMap[item.icon]}
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
