import { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Instagram, Send } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/data/content";

export function LocationSection() {
  const [contactForm, setContactForm] = useState({
    name: "",
    message: "",
  });

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}`;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Olá! Meu nome é ${contactForm.name}.\n\n${contactForm.message}`;
    window.open(
      `${whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <Section id="localizacao">
      <SectionHeader
        title="Localização e Contato"
        subtitle="Venha nos visitar ou entre em contato pelo canal de sua preferência"
      />

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Map and Info */}
        <div className="space-y-6">
          {/* Map placeholder */}
          <div className="bg-muted rounded-2xl overflow-hidden aspect-video flex items-center justify-center border border-border">
            <div className="text-center p-8">
              <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-sm">
                [Embed do Google Maps]
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {siteConfig.address.street}, {siteConfig.address.neighborhood}
              </p>
            </div>
          </div>

          {/* Info cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Address */}
            <div className="bg-card rounded-xl p-4 shadow-soft">
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-lg shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Endereço</h4>
                  <p className="text-sm text-muted-foreground">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.neighborhood}, {siteConfig.address.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card rounded-xl p-4 shadow-soft">
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-lg shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Horários</h4>
                  <p className="text-sm text-muted-foreground">
                    Seg-Sex: {siteConfig.hours.weekdays}
                    <br />
                    Sáb: {siteConfig.hours.saturday}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <Button asChild className="flex-1 min-w-[140px] btn-shadow-primary">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="flex-1 min-w-[140px]">
              <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                <Phone className="mr-2 h-4 w-4" />
                Ligar
              </a>
            </Button>
            <Button asChild variant="outline" className="flex-1 min-w-[140px]">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="mr-2 h-4 w-4" />
                Instagram
              </a>
            </Button>
          </div>
        </div>

        {/* Contact form */}
        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft">
          <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
            Contato Rápido
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            Envie uma mensagem diretamente para nosso WhatsApp
          </p>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Seu nome</Label>
              <Input
                id="contact-name"
                placeholder="Digite seu nome"
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Mensagem</Label>
              <Textarea
                id="contact-message"
                placeholder="Como podemos ajudar?"
                rows={4}
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                required
              />
            </div>

            <Button type="submit" className="w-full btn-shadow-primary">
              <Send className="mr-2 h-4 w-4" />
              Enviar pelo WhatsApp
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}
