
import React, { useEffect } from 'react';
import { useI18n } from '../services/i18nContext';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: string;
}

const SEO = ({ title, description, image, type = 'website' }: SEOProps) => {
  const { language } = useI18n();
  
  // Defaults
  const siteName = "Maître Moad EL JAYIDI - Notaire Tétouan";
  const defaultDescription = "Etude Notariale Maître Moad EL JAYIDI à Tétouan. Services experts en droit immobilier, droit de la famille et des affaires. Wilaya Center.";
  const defaultImage = "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";

  const finalTitle = title ? `${title} | ${siteName}` : siteName;
  const finalDescription = description || defaultDescription;
  const finalImage = image || defaultImage;

  useEffect(() => {
    // Update Document Title
    document.title = finalTitle;

    // Update Meta Tags
    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const updateOG = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', finalDescription);
    updateOG('og:title', finalTitle);
    updateOG('og:description', finalDescription);
    updateOG('og:image', finalImage);
    updateOG('og:type', type);
    updateOG('og:locale', language);
    updateOG('og:site_name', siteName);

  }, [finalTitle, finalDescription, finalImage, type, language]);

  // Local Business Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "NotaryPublic",
    "name": "Maître Moad EL JAYIDI",
    "image": defaultImage,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Quartier Administratif (WILAYA), complexe Wilaya Center, Bloc 3, Imm 3, n°B3",
      "addressLocality": "Tetouan",
      "postalCode": "93000",
      "addressCountry": "MA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 35.5725, 
      "longitude": -5.3625
    },
    "url": window.location.origin,
    "telephone": "+212539998299",
    "email": "etude.eljayidi@gmail.com",
    "priceRange": "$$"
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(structuredData)}
    </script>
  );
};

export default SEO;
