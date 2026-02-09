import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const placeholderImages = [
  { before: "Antes: Pelo embaraçado", after: "Depois: Tosa impecável" },
  { before: "Antes: Pelo sujo", after: "Depois: Limpo e cheiroso" },
  { before: "Antes: Pelo longo", after: "Depois: Tosa verão" },
  { before: "Antes: Sem hidratação", after: "Depois: Pelo brilhante" },
  { before: "Antes: Unhas grandes", after: "Depois: Unhas aparadas" },
  { before: "Antes: Pelo opaco", after: "Depois: Pelo sedoso" },
];

export function GallerySection() {
  return (
    <Section id="galeria" variant="muted">
      <SectionHeader
        title="Antes e Depois"
        subtitle="Veja a transformação dos nossos clientes peludos"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {placeholderImages.map((item, index) => (
          <div
            key={index}
            className={`group relative bg-card rounded-2xl overflow-hidden shadow-soft card-hover aspect-square animate-fade-in-up animation-delay-${Math.min((index + 1) * 100, 400)}`}
          >
            <div className="absolute inset-0 flex items-center justify-center bg-muted">
              <div className="text-center p-4">
                <div className="text-4xl mb-2">🐾</div>
                <p className="text-xs text-muted-foreground">
                  [Imagem: {item.after}]
                </p>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-sm text-background font-medium">
                {item.before} → {item.after}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
