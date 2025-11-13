/**
 * 🏗️ BUILDER.IO - REGISTRE DES COMPOSANTS
 * 
 * Ce fichier enregistre tous les composants React dans Builder.io
 * pour permettre l'édition visuelle par l'équipe Marketing.
 * 
 * IMPORTANT: Ne pas modifier les classes Tailwind dans les composants.
 * Toutes les modifications de contenu se font via Builder.io.
 */

import { Builder } from '@builder.io/react';

// Import des composants
import { Hero } from '../components/features/Hero';
import { ColorGallery } from '../components/features/ColorGallery';
import { ProductCards } from '../components/features/ProductCards';
import { ProductPillars } from '../components/features/ProductPillars';
import { TechnologySection } from '../components/features/TechnologySection';
import { ApplicationsShowcase } from '../components/features/ApplicationsShowcase';
import { SocialProof } from '../components/features/SocialProof';
import { InstallationProcess } from '../components/features/InstallationProcess';
import { ProjectsGallery } from '../components/features/ProjectsGallery';
import { BeforeAfterGallery } from '../components/features/BeforeAfterGallery';
import { FAQ } from '../components/features/FAQ';
import { ContactSection } from '../components/features/ContactSection';
import { Footer } from '../components/layout/Footer';
import { Navigation } from '../components/layout/Navigation';

/**
 * ============================================
 * ENREGISTREMENT DES COMPOSANTS DANS BUILDER.IO
 * ============================================
 */

// 🎨 HERO SECTION
Builder.registerComponent(Hero, {
  name: 'Hero',
  inputs: [
    {
      name: 'badgeText',
      type: 'string',
      defaultValue: 'Garantie 10 ans Anti-Jaunissement',
      helperText: 'Texte du badge en haut'
    },
    {
      name: 'title',
      type: 'string',
      defaultValue: "L'Architecte de Vos Sols",
      helperText: 'Titre principal (H1)'
    },
    {
      name: 'subtitle',
      type: 'richText',
      defaultValue: 'Le revêtement de sol drainant qui fusionne design minéral et résine haute performance. <strong>Sans flaques. Sans joints. Sans jaunissement.</strong> Transformez vos espaces extérieurs en œuvres d\'art durables.',
      helperText: 'Sous-titre (supporte HTML)'
    },
    {
      name: 'ctaPrimaryText',
      type: 'string',
      defaultValue: 'Découvrir Resistone'
    },
    {
      name: 'ctaSecondaryText',
      type: 'string',
      defaultValue: 'Contactez-Nous'
    },
    {
      name: 'logoUrl',
      type: 'file',
      defaultValue: 'https://packity.ma/wp-content/uploads/2025/11/logo-resistone1-1.png',
      allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg', 'webp']
    },
    {
      name: 'images',
      type: 'list',
      defaultValue: [
        { src: 'https://packity.ma/wp-content/uploads/2025/11/LArchitecte-de-Vos-Sols.png', alt: 'luxury pool terrace' },
        { src: 'https://packity.ma/wp-content/uploads/2025/11/pisscine-resitone-moquette-de-pierre-marbre-.jpg', alt: 'modern patio stone' },
        { src: 'https://packity.ma/wp-content/uploads/2025/11/moquette-resine-de-pierre-pour-exteiru-maison-.jpg', alt: 'contemporary driveway' }
      ],
      subFields: [
        {
          name: 'src',
          type: 'file',
          required: true,
          allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
        },
        {
          name: 'alt',
          type: 'string',
          required: true
        }
      ]
    },
    {
      name: 'stats',
      type: 'list',
      defaultValue: [
        { value: '15+', label: 'Années d\'Expertise' },
        { value: '5000+', label: 'Projets Réalisés' },
        { value: '100%', label: 'Drainant' },
        { value: '4.8/5', label: 'Satisfaction Client' }
      ],
      subFields: [
        { name: 'value', type: 'string', required: true },
        { name: 'label', type: 'string', required: true }
      ]
    }
  ]
});

// 🎨 GALERIE DE COULEURS
Builder.registerComponent(ColorGallery, {
  name: 'ColorGallery',
  inputs: [
    {
      name: 'title',
      type: 'string',
      defaultValue: 'La Nature comme Palette'
    },
    {
      name: 'subtitle',
      type: 'text',
      defaultValue: 'Granulats de marbre et pierre sélectionnés, lavés et calibrés. La transparence totale de notre résine aliphatique garantit une couleur stable pendant des décennies.'
    },
    {
      name: 'badgeText',
      type: 'string',
      defaultValue: '7 Couleurs de Pierre Naturelle'
    },
    {
      name: 'colors',
      type: 'list',
      subFields: [
        { name: 'name', type: 'string', required: true },
        { name: 'description', type: 'text', required: true },
        { 
          name: 'image', 
          type: 'file', 
          required: true,
          allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
        },
        { name: 'hex', type: 'color', required: true },
        { name: 'gradient', type: 'string' },
        { name: 'popularity', type: 'number', required: true, min: 0, max: 100 },
        { name: 'vibe', type: 'string', required: true },
        { name: 'projects', type: 'number', required: true }
      ],
      helperText: 'Gérez les 7 couleurs de granulats Resistone'
    }
  ]
});

// 📦 CARTES PRODUITS
Builder.registerComponent(ProductCards, {
  name: 'ProductCards',
  inputs: [
    {
      name: 'title',
      type: 'string',
      defaultValue: 'Tous Nos Produits pour Moquette de Pierre'
    },
    {
      name: 'subtitle',
      type: 'text',
      defaultValue: 'Découvrez notre gamme complète : 7 couleurs de granulats naturels, résine polyuréthane aliphatique anti-UV, primaire d\'accrochage professionnel et kits prêts à poser. Qualité professionnelle garantie.'
    },
    {
      name: 'badgeText',
      type: 'string',
      defaultValue: 'Catalogue Produits'
    },
    {
      name: 'products',
      type: 'list',
      subFields: [
        { name: 'id', type: 'number', required: true },
        { name: 'name', type: 'string', required: true },
        { 
          name: 'category', 
          type: 'string', 
          enum: ['Granulats', 'Liants', 'Primaires', 'Charges'],
          required: true 
        },
        { name: 'description', type: 'longText', required: true },
        { 
          name: 'image', 
          type: 'file', 
          required: true,
          allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
        },
        { 
          name: 'features', 
          type: 'list', 
          subFields: [{ name: 'feature', type: 'string' }],
          required: true 
        },
        { 
          name: 'applications', 
          type: 'list', 
          subFields: [{ name: 'application', type: 'string' }],
          required: true 
        },
        { name: 'packaging', type: 'string', required: true },
        { name: 'coverage', type: 'string' },
        { name: 'color', type: 'color' }
      ],
      helperText: 'Gérez le catalogue de 10 produits Resistone'
    }
  ]
});

// 🔧 PILIERS PRODUITS
Builder.registerComponent(ProductPillars, {
  name: 'ProductPillars',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// 🔬 TECHNOLOGIE
Builder.registerComponent(TechnologySection, {
  name: 'TechnologySection',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// 🏗️ APPLICATIONS
Builder.registerComponent(ApplicationsShowcase, {
  name: 'ApplicationsShowcase',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// ⭐ PREUVE SOCIALE
Builder.registerComponent(SocialProof, {
  name: 'SocialProof',
  inputs: [
    {
      name: 'title',
      type: 'string'
    }
  ]
});

// 🛠️ PROCESSUS D'INSTALLATION
Builder.registerComponent(InstallationProcess, {
  name: 'InstallationProcess',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// 📸 GALERIE PROJETS
Builder.registerComponent(ProjectsGallery, {
  name: 'ProjectsGallery',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// 📊 AVANT/APRÈS
Builder.registerComponent(BeforeAfterGallery, {
  name: 'BeforeAfterGallery',
  inputs: [
    {
      name: 'title',
      type: 'string'
    }
  ]
});

// ❓ FAQ
Builder.registerComponent(FAQ, {
  name: 'FAQ',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// 📧 CONTACT
Builder.registerComponent(ContactSection, {
  name: 'ContactSection',
  inputs: [
    {
      name: 'title',
      type: 'string'
    },
    {
      name: 'subtitle',
      type: 'text'
    }
  ]
});

// 🦶 FOOTER
Builder.registerComponent(Footer, {
  name: 'Footer',
  inputs: []
});

// 🧭 NAVIGATION
Builder.registerComponent(Navigation, {
  name: 'Navigation',
  inputs: []
});

/**
 * ============================================
 * CONFIGURATION BUILDER.IO
 * ============================================
 */

// Clé API (à remplacer par la vraie clé depuis le dashboard Builder.io)
// Builder.init is handled in App.tsx, don't initialize here
// Builder.init('YOUR_BUILDER_IO_API_KEY');

export default Builder;
