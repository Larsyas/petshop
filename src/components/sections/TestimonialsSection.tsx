import { Star, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { testimonials, siteConfig } from "@/data/content";

export function TestimonialsSection() {
  const averageRating = (
    testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length
  ).toFixed(1);

  return (
    <Section id="avaliacoes" variant="muted">
      <SectionHeader
        title="O que dizem nossos clientes"
        subtitle="A satisfação dos tutores e a alegria dos pets são nosso maior orgulho"
      />

      {/* Rating summary */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 p-6 bg-card rounded-2xl shadow-soft max-w-md mx-auto">
        <div className="text-center sm:text-left">
          <div className="text-4xl font-bold text-foreground">{averageRating}</div>
          <div className="flex gap-1 justify-center sm:justify-start">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-5 w-5 fill-warning text-warning"
              />
            ))}
          </div>
        </div>
        <div className="text-center sm:text-left sm:border-l sm:border-border sm:pl-4">
          <p className="text-muted-foreground text-sm">
            Baseado em {testimonials.length * 15}+ avaliações
          </p>
          <Button
            variant="link"
            size="sm"
            asChild
            className="text-primary p-0 h-auto"
          >
            <a
              href={siteConfig.social.google}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver no Google
              <ExternalLink className="ml-1 h-3 w-3" />
            </a>
          </Button>
        </div>
      </div>

      {/* Testimonials grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.name}
            className={`bg-card rounded-2xl p-6 shadow-soft card-hover animate-fade-in-up animation-delay-${Math.min((index + 1) * 100, 400)}`}
          >
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-warning text-warning"
                />
              ))}
            </div>

            <p className="text-foreground/80 mb-4 italic">
              "{testimonial.text}"
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.petName} ({testimonial.petType}) • {testimonial.neighborhood}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <Button asChild variant="outline" size="lg">
          <a
            href={siteConfig.social.google}
            target="_blank"
            rel="noopener noreferrer"
          >
            Deixe sua avaliação no Google
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </Section>
  );
}
