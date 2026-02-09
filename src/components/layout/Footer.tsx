import { PawPrint, Phone, Mail, MapPin, Instagram } from "lucide-react";
import { siteConfig } from "@/data/content";
import { Button } from "@/components/ui/button";

export function Footer() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de mais informações sobre os serviços do PetVida.")}`;

  return (
    <footer className="bg-foreground text-background/90">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 text-background font-heading font-bold text-xl mb-4">
              <PawPrint className="h-7 w-7" />
              <span>{siteConfig.name}</span>
            </div>
            <p className="text-background/70 text-sm mb-4">
              {siteConfig.slogan}
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background/10 rounded-lg hover:bg-background/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>
                  {siteConfig.address.street}, {siteConfig.address.neighborhood}
                  <br />
                  {siteConfig.address.city} - {siteConfig.address.state}
                </span>
              </li>
            </ul>
          </div>

          {/* Horários */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Horários</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li className="flex justify-between">
                <span>Segunda a Sexta</span>
                <span>{siteConfig.hours.weekdays}</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span>{siteConfig.hours.saturday}</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span>{siteConfig.hours.sunday}</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Agende Agora</h4>
            <p className="text-sm text-background/70 mb-4">
              Entre em contato pelo WhatsApp e agende o melhor para seu pet!
            </p>
            <Button
              asChild
              variant="secondary"
              className="w-full btn-shadow-secondary"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Chamar no WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. CNPJ: {siteConfig.cnpj}
          </p>
          <div className="flex gap-6">
            <a
              href="/politica-de-privacidade"
              className="hover:text-background transition-colors"
            >
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
