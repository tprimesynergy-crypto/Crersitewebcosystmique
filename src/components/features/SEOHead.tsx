import { useEffect } from 'react';

// 🎯 TYPES DE SCHÉMAS JSON-LD SUPPORTÉS
export type SchemaType = 
  | 'WebPage'
  | 'Product' 
  | 'Service'
  | 'FAQPage'
  | 'Article'
  | 'BlogPosting'
  | 'Organization'
  | 'HowTo'
  | 'LocalBusiness';

// 🏗️ Props Interface - Compatible Builder.io
interface SEOHeadProps {
  // Meta Tags Essentiels (Editable via Builder.io)
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  
  // Open Graph (Partage Social)
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  
  // Twitter Card
  twitterCard?: 'summary' | 'summary_large_image';
  twitterImage?: string;
  
  // Schema JSON-LD (Editable via Builder.io)
  schemaType?: SchemaType;
  schemaData?: Record<string, any>; // Données structurées personnalisées
  
  // SEO Avancé
  noIndex?: boolean; // Empêche l'indexation (pages de test)
  keywords?: string; // Mots-clés (optionnel, peu utilisé par Google)
  author?: string; // Pour les articles
  publishDate?: string; // Pour les articles
  modifiedDate?: string; // Pour les articles
  
  // Langue et Localisation
  locale?: string; // ex: 'fr_MA', 'ar_MA'
  alternateLanguages?: Array<{ lang: string; url: string }>; // Versions multilingues
}

// 🎨 Valeurs par Défaut (Fallback si Builder.io ne fournit pas de données)
const DEFAULT_SEO: SEOHeadProps = {
  metaTitle: 'Resistone - Sol Drainant en Résine | Moquette de Pierre Premium',
  metaDescription: 'Resistone : Le revêtement de sol drainant en résine polyuréthane aliphatique. Sans jaunissement, antidérapant, drainant. Pour terrasses, piscines, allées. Garantie 10 ans.',
  canonicalUrl: 'https://www.resistone.ma',
  ogType: 'website',
  ogImage: 'https://packity.ma/wp-content/uploads/2025/11/LArchitecte-de-Vos-Sols.png',
  twitterCard: 'summary_large_image',
  locale: 'fr_MA',
  noIndex: false,
};

/**
 * 🧠 SEOHead - Composant de gestion du SEO
 * Compatible Builder.io avec injection de données dynamiques
 */
export function SEOHead(props: SEOHeadProps) {
  const {
    metaTitle = DEFAULT_SEO.metaTitle,
    metaDescription = DEFAULT_SEO.metaDescription,
    canonicalUrl = DEFAULT_SEO.canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage = DEFAULT_SEO.ogImage,
    ogType = DEFAULT_SEO.ogType,
    twitterCard = DEFAULT_SEO.twitterCard,
    twitterImage,
    schemaType,
    schemaData,
    noIndex = DEFAULT_SEO.noIndex,
    keywords,
    author,
    publishDate,
    modifiedDate,
    locale = DEFAULT_SEO.locale,
    alternateLanguages,
  } = props;

  useEffect(() => {
    // 1️⃣ TITRE DE LA PAGE
    document.title = metaTitle || DEFAULT_SEO.metaTitle!;

    // 2️⃣ META DESCRIPTION
    updateMetaTag('name', 'description', metaDescription || DEFAULT_SEO.metaDescription!);

    // 3️⃣ KEYWORDS (Optionnel)
    if (keywords) {
      updateMetaTag('name', 'keywords', keywords);
    }

    // 4️⃣ AUTHOR (Pour les articles)
    if (author) {
      updateMetaTag('name', 'author', author);
    }

    // 5️⃣ ROBOTS (No-Index si nécessaire)
    if (noIndex) {
      updateMetaTag('name', 'robots', 'noindex, nofollow');
    } else {
      updateMetaTag('name', 'robots', 'index, follow');
    }

    // 6️⃣ CANONICAL URL
    updateLinkTag('canonical', canonicalUrl || DEFAULT_SEO.canonicalUrl!);

    // 7️⃣ OPEN GRAPH (Facebook, LinkedIn)
    updateMetaTag('property', 'og:title', ogTitle || metaTitle || DEFAULT_SEO.metaTitle!);
    updateMetaTag('property', 'og:description', ogDescription || metaDescription || DEFAULT_SEO.metaDescription!);
    updateMetaTag('property', 'og:image', ogImage || DEFAULT_SEO.ogImage!);
    updateMetaTag('property', 'og:url', canonicalUrl || DEFAULT_SEO.canonicalUrl!);
    updateMetaTag('property', 'og:type', ogType || DEFAULT_SEO.ogType!);
    updateMetaTag('property', 'og:locale', locale || DEFAULT_SEO.locale!);
    updateMetaTag('property', 'og:site_name', 'Resistone by Resipro');

    // 8️⃣ TWITTER CARD
    updateMetaTag('name', 'twitter:card', twitterCard || DEFAULT_SEO.twitterCard!);
    updateMetaTag('name', 'twitter:title', ogTitle || metaTitle || DEFAULT_SEO.metaTitle!);
    updateMetaTag('name', 'twitter:description', ogDescription || metaDescription || DEFAULT_SEO.metaDescription!);
    updateMetaTag('name', 'twitter:image', twitterImage || ogImage || DEFAULT_SEO.ogImage!);

    // 9️⃣ LANGUES ALTERNATIVES (Hreflang)
    if (alternateLanguages && alternateLanguages.length > 0) {
      alternateLanguages.forEach(({ lang, url }) => {
        updateLinkTag('alternate', url, { hreflang: lang });
      });
    }

    // 🔟 SCHÉMAS JSON-LD
    const schemas: any[] = [];

    // Schéma Organization (Toujours présent)
    schemas.push(getOrganizationSchema());

    // Schéma spécifique selon le type de page
    if (schemaType && schemaData) {
      schemas.push(generateSchema(schemaType, schemaData));
    }

    // Injecter tous les schémas
    const scriptIds: string[] = [];
    schemas.forEach((schema, index) => {
      const scriptId = `schema-${schemaType || 'org'}-${index}`;
      scriptIds.push(scriptId);
      updateJsonLdScript(scriptId, schema);
    });

    // Cleanup function
    return () => {
      scriptIds.forEach(id => {
        const script = document.getElementById(id);
        if (script) document.head.removeChild(script);
      });
    };
  }, [metaTitle, metaDescription, canonicalUrl, ogImage, schemaType, schemaData, noIndex, locale]);

  return null; // Ce composant n'affiche rien dans le DOM
}

// 🛠️ HELPER FUNCTIONS

/**
 * Crée ou met à jour une balise <meta>
 */
function updateMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Crée ou met à jour une balise <link>
 */
function updateLinkTag(rel: string, href: string, extraAttrs?: Record<string, string>) {
  let tag = document.querySelector(`link[rel="${rel}"]${extraAttrs?.hreflang ? `[hreflang="${extraAttrs.hreflang}"]` : ''}`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    if (extraAttrs) {
      Object.entries(extraAttrs).forEach(([key, value]) => {
        tag!.setAttribute(key, value);
      });
    }
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

/**
 * Crée ou met à jour un script JSON-LD
 */
function updateJsonLdScript(id: string, schemaObject: Record<string, any>) {
  let script = document.getElementById(id) as HTMLScriptElement;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObject);
}

// 📊 GÉNÉRATEURS DE SCHÉMAS JSON-LD

/**
 * Schéma Organization (Toujours présent)
 */
function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Resistone by Resipro',
    url: 'https://www.resistone.ma',
    logo: 'https://packity.ma/wp-content/uploads/2025/11/logo-resistone1.png',
    description: 'Fabricant et installateur de sols drainants en résine et moquette de pierre haute performance au Maroc',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '402 Bd Zerktouni',
      addressLocality: 'Casablanca',
      postalCode: '20040',
      addressCountry: 'MA'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Service Client',
      telephone: '+212-XXX-XXXXXX',
      availableLanguage: ['fr', 'ar'],
      areaServed: 'MA'
    },
    sameAs: [
      'https://web.facebook.com/profile.php?id=61582925678717',
      'https://www.instagram.com/resis.tone/',
      'https://www.linkedin.com/company/109547472/'
    ]
  };
}

/**
 * Générateur de schémas dynamiques
 */
function generateSchema(type: SchemaType, data: Record<string, any>) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data
  };

  // Enrichissements spécifiques par type
  switch (type) {
    case 'Product':
    case 'Service':
      return {
        ...baseSchema,
        brand: {
          '@type': 'Brand',
          name: 'Resistone'
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'MAD',
          availability: 'https://schema.org/InStock',
          ...data.offers
        }
      };

    case 'Article':
    case 'BlogPosting':
      return {
        ...baseSchema,
        publisher: {
          '@type': 'Organization',
          name: 'Resistone by Resipro',
          logo: {
            '@type': 'ImageObject',
            url: 'https://packity.ma/wp-content/uploads/2025/11/logo-resistone1.png'
          }
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': data.url || 'https://www.resistone.ma'
        }
      };

    case 'FAQPage':
      // Les données doivent contenir mainEntity: [{@type: Question, ...}]
      return baseSchema;

    case 'HowTo':
      // Les données doivent contenir step: [{@type: HowToStep, ...}]
      return baseSchema;

    case 'LocalBusiness':
      return {
        ...baseSchema,
        '@type': 'LocalBusiness',
        priceRange: 'Sur devis',
        openingHours: 'Mo-Fr 08:00-18:00',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 33.5731,
          longitude: -7.5898
        }
      };

    default:
      return baseSchema;
  }
}

// 🎁 EXPORT DES SCHÉMAS PRÉ-DÉFINIS (Pour usage direct dans les pages)

export const SCHEMAS = {
  // Schéma produit Resistone
  product: {
    name: 'Resistone - Sol Drainant en Résine',
    description: 'Revêtement de sol drainant composé de granulats de pierre naturelle et résine polyuréthane aliphatique. Garanti sans jaunissement 10 ans.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/LArchitecte-de-Vos-Sols.png',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '127',
      bestRating: '5',
      worstRating: '1'
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Drainant',
        value: '100%'
      },
      {
        '@type': 'PropertyValue',
        name: 'Garantie Anti-Jaunissement',
        value: '10 ans'
      },
      {
        '@type': 'PropertyValue',
        name: 'Type de Résine',
        value: 'Polyuréthane Aliphatique'
      }
    ]
  },

  // Schéma FAQ Resistone
  faq: {
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Est-ce que la résine Resistone jaunit au soleil?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Non, absolument pas. Resistone utilise exclusivement une résine 100% polyuréthane aliphatique (RESI BIND PU AL 2K) qui est totalement insensible aux UV. Contrairement aux résines époxy ou PU aromatiques qui jaunissent, notre technologie garantit une stabilité parfaite de la couleur pendant 10 ans minimum.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quelle est la durée de vie d\'un sol Resistone?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'La durée de vie de Resistone est très longue, dépassant facilement 15-20 ans. La pierre naturelle ne s\'use pas et la résine polyuréthane aliphatique conserve sa solidité structurelle pendant des décennies avec un entretien minimal.'
        }
      },
      {
        '@type': 'Question',
        name: 'Comment entretenir un sol en moquette de pierre Resistone?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'L\'entretien est très simple : un lavage 1-2 fois par an à l\'eau avec un jet basse pression ou une brosse douce et du savon neutre (type savon noir) suffit. Pour les taches grasses, utilisez un dégraissant spécifique pour résine.'
        }
      },
      {
        '@type': 'Question',
        name: 'Resistone est-il vraiment drainant?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Oui, 100% drainant. Grâce aux vides entre les galets (structure ouverte), l\'eau traverse instantanément le revêtement et s\'écoule selon la pente du support. Votre terrasse est sèche quelques minutes après la pluie.'
        }
      },
      {
        '@type': 'Question',
        name: 'Peut-on poser Resistone autour d\'une piscine?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolument ! C\'est même l\'une des meilleures applications. Resistone est antidérapant même mouillé, drainant (pas de flaques), résistant au chlore et aux produits piscine, et ne chauffe pas au soleil comme du carrelage.'
        }
      }
    ]
  },

  // Schéma HowTo Installation
  howTo: {
    name: 'Installation d\'un Sol Drainant Resistone',
    description: 'Processus complet d\'installation d\'un revêtement de sol drainant en moquette de pierre Resistone',
    totalTime: 'P2D',
    tool: ['Bétonnière', 'Truelle', 'Rouleau', 'Ponceuse diamant'],
    supply: ['Primaire RESIPRO X-947', 'Liant RESI BIND PU AL 2K', 'Granulats RESI PEBBLE', 'Sable de silice T1'],
    step: [
      {
        '@type': 'HowToStep',
        name: 'Préparation du Support',
        text: 'Inspection et préparation mécanique du support béton. Ponçage diamant pour ouvrir la porosité. Vérification des pentes d\'évacuation (minimum 1.5%).',
        position: 1
      },
      {
        '@type': 'HowToStep',
        name: 'Application du Primaire',
        text: 'Application au rouleau du primaire RESIPRO X-947 pour assurer la liaison chimique avec le support. Consommation : 300-400g/m².',
        position: 2
      },
      {
        '@type': 'HowToStep',
        name: 'Saupoudrage de Silice',
        text: 'Saupoudrage à refus de sable de silice T1 sur le primaire frais pour créer la griffe mécanique. Balayage de l\'excédent après séchage.',
        position: 3
      },
      {
        '@type': 'HowToStep',
        name: 'Mélange Liant + Granulats',
        text: 'Mélange en bétonnière du liant RESI BIND PU AL 2K avec les granulats RESI PEBBLE selon un ratio précis de 5% (1kg de liant pour 20kg de granulats).',
        position: 4
      },
      {
        '@type': 'HowToStep',
        name: 'Application de la Moquette',
        text: 'Étalement du mélange à l\'épaisseur désirée (1.2cm ou 2.4cm) à l\'aide de guides métalliques. Travail par zones de 20-30m².',
        position: 5
      },
      {
        '@type': 'HowToStep',
        name: 'Lissage Final',
        text: 'Compactage et lissage à la truelle pour obtenir une finition parfaitement plane et esthétique. Séchage 24-48h avant mise en service.',
        position: 6
      }
    ]
  }
};
