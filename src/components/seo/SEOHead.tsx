import { useEffect } from "react";
import { siteConfig } from "@/data/content";

export function SEOHead() {
  useEffect(() => {
    // Update document title
    document.title = `${siteConfig.name} - Pet Shop e Banho & Tosa em Itajaí SC`;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      "content",
      `${siteConfig.slogan}. Serviços de banho, tosa, spa e cuidados para cães e gatos em Itajaí. Agende pelo WhatsApp!`
    );

    // Add JSON-LD structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "PetStore",
      "name": siteConfig.name,
      "description": `Pet Shop e Banho & Tosa em Itajaí. ${siteConfig.slogan}`,
      "url": window.location.origin,
      "telephone": siteConfig.phone,
      "email": siteConfig.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": siteConfig.address.street,
        "addressLocality": siteConfig.address.city,
        "addressRegion": siteConfig.address.state,
        "postalCode": siteConfig.address.zip,
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -26.9000,
        "longitude": -48.6500
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "08:00",
          "closes": "19:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "08:00",
          "closes": "17:00"
        }
      ],
      "priceRange": "$$",
      "image": `${window.location.origin}/placeholder.svg`,
      "sameAs": [
        siteConfig.social.instagram,
        siteConfig.social.google
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Serviços para Pets",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Banho para Pets",
              "description": "Banho completo com shampoo especial, secagem e escovação"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Tosa para Pets",
              "description": "Tosa higiênica e estética para cães e gatos"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Spa Premium",
              "description": "Tratamento completo com hidratação e massagem"
            }
          }
        ]
      },
      "areaServed": {
        "@type": "City",
        "name": "Itajaí",
        "containedIn": {
          "@type": "State",
          "name": "Santa Catarina"
        }
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    // Cleanup
    return () => {
      const scriptToRemove = document.querySelector('script[type="application/ld+json"]');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  return null;
}
