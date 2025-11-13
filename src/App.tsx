import { useState, useEffect } from "react";
import { BuilderComponent, builder } from "@builder.io/react";
import { ThemeProvider } from "next-themes";

// Importer vos pages actuelles comme fallback
import { HomePage } from "./pages/HomePage";
import { ParticuliersPage } from "./pages/ParticuliersPage";
import { ProfessionnelsPage } from "./pages/ProfessionnelsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { CalculatorPage } from "./pages/CalculatorPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { Navigation } from "./components/layout/Navigation";
import { Footer } from "./components/layout/Footer";
import { FloatingProgress } from "./components/features/FloatingProgress";
import { SEOHead, SCHEMAS } from "./components/features/SEOHead";
import { PerformanceMonitor } from "./components/features/PerformanceMonitor";
import { AccessibilityChecker } from "./components/features/AccessibilityChecker";
import { Toaster } from "./components/ui/sonner";

// Récupérer l'API Key depuis les variables d'environnement
// Protection contre import.meta.env undefined
const apiKey =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.VITE_BUILDER_PUBLIC_API_KEY
    : undefined;

// Initialiser Builder.io si l'API Key est présente ET valide
let isBuilderInitialized = false;
const isValidKey =
  apiKey &&
  apiKey !== "VOTRE_CLE_ICI" &&
  apiKey !== "PLACEHOLDER";

if (isValidKey) {
  try {
    // 1. Initialiser Builder.io
    builder.init(apiKey);
    isBuilderInitialized = true;
    console.log("✅ Builder.io initialisé avec succès");

    // 2. Configurer Builder.io
    builder.apiVersion = "v3";

    // 3. Configurer les design tokens
    builder.register("editor.settings", {
      styleStrictMode: false,
      designTokens: {
        colors: [
          { name: "Emerald Primary", value: "#10b981" },
          { name: "Emerald Dark", value: "#059669" },
          { name: "Blue Primary", value: "#3b82f6" },
          { name: "Slate 50", value: "#f8fafc" },
          { name: "Slate 900", value: "#0f172a" },
        ],
        spacing: [
          { name: "XS", value: "0.5rem" },
          { name: "SM", value: "1rem" },
          { name: "MD", value: "1.5rem" },
          { name: "LG", value: "2rem" },
          { name: "XL", value: "3rem" },
          { name: "2XL", value: "4rem" },
        ],
      },
    });

    console.log("✅ Configuration Builder.io chargée");
  } catch (error) {
    console.error(
      "❌ Erreur lors de l'initialisation de Builder.io:",
      error,
    );
  }
} else {
  // Mode React pur - Site 100% fonctionnel
  console.log(
    "📌 Mode React pur activé - Le site fonctionne à 100%",
  );

  if (!apiKey) {
    console.info(
      "💡 Builder.io non activé : Fichier .env manquant ou variable non définie",
    );
    console.info(
      "   → Le site fonctionne parfaitement sans Builder.io (mode React)",
    );
    console.info(
      "   → Pour activer Builder.io : Créez .env avec VITE_BUILDER_PUBLIC_API_KEY=votre_vraie_cle",
    );
  } else if (
    apiKey === "PLACEHOLDER" ||
    apiKey === "VOTRE_CLE_ICI"
  ) {
    console.info(
      "💡 Builder.io non activé : Clé placeholder détectée dans .env",
    );
    console.info(
      "   → Le site fonctionne parfaitement sans Builder.io (mode React)",
    );
    console.info(
      "   → Pour activer Builder.io : Remplacez PLACEHOLDER par votre vraie clé Builder.io",
    );
    console.info(
      "   → Obtenir une clé : https://builder.io → Settings → API Keys",
    );
  }
}

type Page =
  | "home"
  | "particuliers"
  | "professionnels"
  | "about"
  | "contact"
  | "calculator"
  | "blog"
  | "blog-post";

export default function App() {
  console.log('App component rendering...');
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [currentBlogSlug, setCurrentBlogSlug] =
    useState<string>("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [builderContent, setBuilderContent] =
    useState<any>(null);
  const [useBuilderIO, setUseBuilderIO] = useState(false); // Toggle pour tester Builder.io

  const handleNavigate = (page: string, slug?: string) => {
    // Gérer les anchors (ex: professionnels#architectes)
    if (page.includes("#")) {
      const [basePage, hash] = page.split("#");
      setCurrentPage(basePage as Page);

      // Attendre que la page soit rendue avant de scroller
      setTimeout(() => {
        window.location.hash = hash;
        // Scroll vers la section si elle existe
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      setCurrentPage(page as Page);
      // Réinitialiser le hash si on navigue vers une page sans anchor
      window.location.hash = "";
    }

    if (slug) {
      setCurrentBlogSlug(slug);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Charger le contenu depuis Builder.io
  useEffect(() => {
    if (useBuilderIO && apiKey && apiKey !== "VOTRE_CLE_ICI") {
      builder
        .get("page", {
          userAttributes: {
            urlPath: `/${currentPage}`,
          },
        })
        .promise()
        .then((content) => {
          if (content) {
            setBuilderContent(content);
            console.log(
              "✅ Contenu Builder.io chargé pour:",
              currentPage,
            );
          } else {
            console.log(
              "ℹ️ Pas de contenu Builder.io pour:",
              currentPage,
            );
            setBuilderContent(null);
          }
        })
        .catch((err) => {
          console.error("❌ Erreur Builder.io:", err);
          setBuilderContent(null);
        });
    }
  }, [currentPage, useBuilderIO]);

  const renderPage = () => {
    // Si Builder.io est activé ET qu'on a du contenu, utiliser Builder.io
    if (useBuilderIO && builderContent) {
      return (
        <BuilderComponent
          model="page"
          content={builderContent}
          data={{
            onNavigate: handleNavigate,
            currentPage,
            currentBlogSlug,
          }}
        />
      );
    }

    // Sinon, fallback sur les pages React actuelles
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "particuliers":
        return <ParticuliersPage onNavigate={handleNavigate} />;
      case "professionnels":
        return (
          <ProfessionnelsPage onNavigate={handleNavigate} />
        );
      case "blog":
        return <BlogPage onNavigate={handleNavigate} />;
      case "blog-post":
        return (
          <BlogPostPage
            slug={
              currentBlogSlug ||
              "resine-aliphatique-vs-aromatique-guide-complet"
            }
            onNavigate={handleNavigate}
          />
        );
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage onNavigate={handleNavigate} />;
      case "calculator":
        return <CalculatorPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  // 🎯 Configuration SEO dynamique selon la page
  const getSEOConfig = () => {
    switch (currentPage) {
      case "home":
        return {
          metaTitle:
            "Resistone - Sol Drainant en Résine | Moquette de Pierre Premium",
          metaDescription:
            "Resistone : Le revêtement de sol drainant en résine polyuréthane aliphatique. Sans jaunissement, antidérapant, drainant. Pour terrasses, piscines, allées. Garantie 10 ans.",
          canonicalUrl: "https://www.resistone.ma",
          schemaType: "WebPage" as const,
          schemaData: SCHEMAS.product,
        };
      case "particuliers":
        return {
          metaTitle:
            "Particuliers - Sol Drainant pour Terrasses & Piscines | Resistone",
          metaDescription:
            "Solutions de sol drainant en moquette de pierre pour particuliers. Terrasses, plages de piscine, allées. Pose professionnelle au Maroc.",
          canonicalUrl: "https://www.resistone.ma/particuliers",
          schemaType: "Service" as const,
          schemaData: SCHEMAS.product,
        };
      case "professionnels":
        return {
          metaTitle:
            "Professionnels - Architectes, Installateurs, Revendeurs | Resistone",
          metaDescription:
            "Partenariat professionnel : formations techniques, support chantier, tarifs dégressifs. Rejoignez le réseau Resistone.",
          canonicalUrl:
            "https://www.resistone.ma/professionnels",
          schemaType: "Service" as const,
        };
      case "blog":
        return {
          metaTitle:
            "Blog - Guides Techniques & Conseils d'Experts | Resistone",
          metaDescription:
            "Conseils d'experts, guides techniques et actualités sur les sols drainants en résine. Tout savoir sur la moquette de pierre.",
          canonicalUrl: "https://www.resistone.ma/blog",
          schemaType: "WebPage" as const,
        };
      case "about":
        return {
          metaTitle:
            "Qui Sommes-Nous - Notre Histoire | Resistone",
          metaDescription:
            "Resistone by Resipro : fabricant marocain de sols drainants depuis 2009. Notre expertise, nos valeurs, notre engagement qualité.",
          canonicalUrl: "https://www.resistone.ma/about",
          schemaType: "Organization" as const,
          schemaData: SCHEMAS.faq,
        };
      case "contact":
        return {
          metaTitle: "Contact - Devis Gratuit | Resistone",
          metaDescription:
            "Contactez-nous pour un devis gratuit. Showroom à Casablanca. Interventions sur tout le Maroc.",
          canonicalUrl: "https://www.resistone.ma/contact",
          schemaType: "LocalBusiness" as const,
        };
      case "calculator":
        return {
          metaTitle:
            "Calculateur de Matériaux - Estimez Vos Besoins | Resistone",
          metaDescription:
            "Calculez précisément vos besoins en granulats, résine et primaire. Outil professionnel gratuit.",
          canonicalUrl: "https://www.resistone.ma/calculator",
          schemaType: "WebPage" as const,
          schemaData: SCHEMAS.howTo,
        };
      default:
        return {
          metaTitle:
            "Resistone - Sol Drainant en Résine | Moquette de Pierre Premium",
          metaDescription:
            "Resistone : Le revêtement de sol drainant en résine polyuréthane aliphatique.",
          canonicalUrl: "https://www.resistone.ma",
        };
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {/* 🎯 SEO Head avec données dynamiques */}
      <SEOHead {...getSEOConfig()} />

      {/* 🚀 Monitoring des Core Web Vitals (Dev only) */}
      <PerformanceMonitor
        debug={process.env.NODE_ENV === "development"}
        sendToGA={false}
      />

      {/* ♿ Vérification d'Accessibilité WCAG (Dev only) */}
      <AccessibilityChecker
        enabled={process.env.NODE_ENV === "development"}
        logToConsole={true}
        visualDebug={false}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Toggle Builder.io / React (pour testing - À RETIRER en production) */}
        <div className="fixed top-4 right-4 z-50 bg-white p-3 rounded-lg shadow-lg border border-slate-200">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={useBuilderIO}
              onChange={(e) =>
                setUseBuilderIO(e.target.checked)
              }
              className="w-4 h-4 cursor-pointer"
            />
            <span
              className={
                useBuilderIO
                  ? "text-emerald-600"
                  : "text-slate-600"
              }
            >
              {useBuilderIO ? "🟢 Builder.io" : "⚪ React"}
            </span>
          </label>
          {useBuilderIO && !builderContent && (
            <p className="text-xs text-orange-500 mt-1">
              Créez une page dans Builder.io
            </p>
          )}
        </div>

        <Navigation
          currentPage={currentPage}
          onNavigate={(page) => handleNavigate(page)}
        />
        {renderPage()}
        <Footer onNavigate={(page) => handleNavigate(page)} />

        {/* Gamification uniquement sur les pages importantes */}
        {["home", "particuliers", "professionnels"].includes(
          currentPage,
        ) && <FloatingProgress progress={scrollProgress} />}

        <Toaster />
      </div>
    </ThemeProvider>
  );
}