import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Check, ShoppingBag, Droplet, Sparkles, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// 🏗️ Builder.io Props Interface
export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  features: string[];
  applications: string[];
  packaging: string;
  coverage?: string;
  color?: string;
}

interface ProductCardsProps {
  onNavigate?: (page: string, slug?: string) => void;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  products?: Product[];
}

// Données par défaut (fallback si Builder.io ne fournit pas les données)
const defaultProducts: Product[] = [
  {
    id: 1,
    name: 'Blanc Carrare',
    category: 'Granulats',
    description: 'L\'incarnation de la pureté et du design minimaliste. Sa blancheur éclatante crée une surface lumineuse et prestigieuse, idéale pour les architectures contemporaines et les espaces cherchant à maximiser la lumière.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Blanc-de-Carrare-scaled.jpg',
    features: ['Marbre naturel 100%', 'Garanti anti-jaunissement', 'Finition lumineuse et épurée', 'Excellente réflectivité thermique'],
    applications: ['Contours de piscine de luxe', 'Terrasses contemporaines', 'Patios minimalistes', 'Espaces intérieurs/extérieurs'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#F5F5F0'
  },
  {
    id: 2,
    name: 'Jaune de Sienne',
    category: 'Granulats',
    description: 'Une palette chaude et ensoleillée qui évoque l\'authenticité de la Toscane. Idéale pour créer des espaces accueillants et naturels, cette teinte s\'harmonise parfaitement avec les aménagements paysagers méditerranéens.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/jaune-de-sienne-scaled.jpg',
    features: ['Marbre naturel 100%', 'Teintes dorées et ambrées', 'Résistant aux UV', 'Aspect naturel et chaleureux'],
    applications: ['Terrasses et patios ensoleillés', 'Chemins de jardin et allées', 'Ambiance provençale ou rustique-chic', 'Plages de piscine naturelles'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#F4D03F'
  },
  {
    id: 3,
    name: 'Brèche Pernice',
    category: 'Granulats',
    description: 'Un mélange subtil et élégant de tons crème, beige et rosés. Sa texture visuelle nuancée offre une profondeur unique, parfaite pour des surfaces de caractère qui masquent les imperfections du quotidien.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/breche-pernice-scaled.jpg',
    features: ['Marbre naturel 100%', 'Mélange de couleurs riche et nuancé', 'Résistant aux UV', 'Idéal pour la rénovation'],
    applications: ['Rénovation d\'escaliers', 'Terrasses de caractère', 'Espaces traditionnels ou classiques', 'Entrées de maison de prestige'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#E5D5B8'
  },
  {
    id: 4,
    name: 'Rouge de Vérone',
    category: 'Granulats',
    description: 'Une teinte terre cuite riche et profonde, inspirée du marbre italien classique. Apporte une chaleur distinctive et un caractère affirmé aux aménagements paysagers et aux allées.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Rouge-de-verone-scaled.jpg',
    features: ['Marbre naturel 100%', 'Couleur intense et chaleureuse', 'Résistant aux UV', 'Forte personnalité visuelle'],
    applications: ['Allées et accès (carrossable)', 'Patios et cours intérieures', 'Création de contrastes avec la végétation', 'Espaces au style méditerranéen'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#C0504D'
  },
  {
    id: 5,
    name: 'Gris Original',
    category: 'Granulats',
    description: 'Le gris intemporel par excellence. Une teinte neutre et équilibrée qui s\'harmonise avec toutes les architectures, du plus classique au plus contemporain. Le choix de la polyvalence et de l\'élégance discrète.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Gris-original-scaled.jpg',
    features: ['Marbre naturel 100%', 'Teinte grise neutre et polyvalente', 'Résistant aux UV', 'Masque efficacement les salissures'],
    applications: ['Terrasses modernes', 'Allées carrossables (usage résidentiel)', 'Périmètres de bâtiments', 'Balcons et loggias'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#6B7280'
  },
  {
    id: 6,
    name: 'Noir Ébène',
    category: 'Granulats',
    description: 'Un noir profond et intense pour un design sophistiqué et audacieux. Parfait pour créer des contrastes saisissants, délimiter des zones ou souligner les lignes d\'une architecture moderne.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/noir-Ebene-resistone-scaled.jpg',
    features: ['Marbre naturel 100%', 'Noir intense et uni', 'Résistant aux UV', 'Finition haut de gamme'],
    applications: ['Entrées de prestige', 'Terrasses design', 'Création de motifs et logos', 'Mise en valeur de mobilier extérieur'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#1a1a1a'
  },
  {
    id: 7,
    name: 'Noir Basalte',
    category: 'Granulats',
    description: 'Granulats de basalte d\'un noir pur pour un design contemporain. Offre une densité et une résistance exceptionnelles, supérieures au marbre, le destinant aux zones à fort passage et aux applications carrossables exigeantes.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/noir_Plan-de-travail-1-scaled.jpg',
    features: ['Basalte haute densité', 'Couleur stable et profonde', 'Non poreux', 'Résistance supérieure à l\'usure et à la compression'],
    applications: ['Allées carrossables (trafic intense)', 'Zones de stationnement de prestige', 'Espaces commerciaux à fort trafic', 'Design industriel et contemporain'],
    packaging: 'Sac de 25 kg',
    coverage: '4-5 m² / sac',
    color: '#0a0a0a'
  },
  {
    id: 8,
    name: 'Résine Aliphatique PU',
    category: 'Liants',
    description: 'Résine polyuréthane aliphatique bi-composant. Technologie anti-UV et anti-jaunissement garantie 10 ans. Le liant premium pour moquette de pierre extérieure.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Resine-de-moquete-de-pierre-resistone.png',
    features: ['Anti-UV aliphatique', 'Garantie 10 ans', 'Souple et résistant', 'Bi-composant A+B'],
    applications: ['Extérieur Plein Soleil', 'Toutes Zones', 'Climat Méditerranéen', 'Zones Exposées'],
    packaging: 'Bidon de 10 kg',
    coverage: '800 g/m²'
  },
  {
    id: 9,
    name: 'Primaire d\'Accrochage',
    category: 'Primaires',
    description: 'Primaire époxy bi-composant haute performance. Assure une adhérence optimale sur béton, carrelage et tous supports minéraux.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Primaire-dAccrochage-resistone-.jpg',
    features: ['Adhérence maximale', 'Multi-supports', 'Séchage 6-8h', 'Sans solvant'],
    applications: ['Béton Lisse', 'Dalle Béton', 'Carrelage Existant', 'Pierre Naturelle'],
    packaging: 'Kit de 5 kg (A+B)',
    coverage: '300-500 g/m²'
  },
  {
    id: 10,
    name: 'Silice Calibrée',
    category: 'Charges',
    description: 'Silice de quartz calibrée pour renforcement mécanique optimal. Améliore la résistance à l\'abrasion et l\'effet antidérapant de la surface.',
    image: 'https://packity.ma/wp-content/uploads/2025/11/silice-1.jpg',
    features: ['Quartz calibré', 'Renfort mécanique', 'Effet antidérapant', 'Haute pureté'],
    applications: ['Systèmes Piétons', 'Zones Carrossables', 'Renforcement', 'Tout Projet'],
    packaging: 'Sac de 25 kg',
    coverage: '1,5 kg/m²'
  }
];

const categories = [
  { id: 'all', name: 'Tous les Produits', icon: Package },
  { id: 'Granulats', name: 'Granulats', icon: Sparkles },
  { id: 'Liants', name: 'Résines', icon: Droplet },
  { id: 'Primaires', name: 'Primaires', icon: ShoppingBag },
  { id: 'Charges', name: 'Charges', icon: Package }
];

export function ProductCards({ 
  onNavigate,
  title = "Tous Nos Produits pour Moquette de Pierre",
  subtitle = "Découvrez notre gamme complète : 7 couleurs de granulats naturels, résine polyuréthane aliphatique anti-UV, primaire d'accrochage professionnel et kits prêts à poser. Qualité professionnelle garantie.",
  badgeText = "Catalogue Produits",
  products = defaultProducts
}: ProductCardsProps = {}) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <Badge className="mb-3 sm:mb-4 bg-emerald-100 text-emerald-800 border-emerald-200 text-xs sm:text-sm">
            {badgeText}
          </Badge>
          <h2 className="mb-3 sm:mb-4 px-2">{title}</h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto px-2">
            {subtitle}
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 md:mb-12"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-xl transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base ${
                  filter === cat.id
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{cat.name}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="hover:scale-[1.02] sm:hover:scale-100"
              >
                <Card 
                  className="overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-300 border-2 hover:border-emerald-200 h-full"
                  onClick={() => setSelectedProduct(product)}
                >
                  {/* Product Image */}
                  <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Checkmark overlay on hover */}
                    <div className="absolute inset-0 bg-emerald-600/90 opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center">
                        <Check className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                      </div>
                    </div>

                    {/* Category Badge */}
                    <Badge className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white text-slate-900 border-slate-200 text-xs">
                      {product.category}
                    </Badge>
                  </div>

                  {/* Product Info */}
                  <div className="p-3 sm:p-4 md:p-5">
                    <h3 className="mb-1.5 sm:mb-2 text-base sm:text-lg">{product.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mb-2 sm:mb-3 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-0.5 sm:space-y-1 mb-3 sm:mb-4">
                      {product.features.slice(0, 2).map((feature, i) => (
                        <div key={i} className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-600">
                          <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-600 rounded-full flex-shrink-0" />
                          <span className="line-clamp-1">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Packaging & Coverage */}
                    <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-slate-100">
                      <span className="text-[10px] sm:text-xs text-slate-500 truncate flex-1">{product.packaging}</span>
                      {product.coverage && (
                        <Badge variant="outline" className="text-[10px] sm:text-xs bg-emerald-50 text-emerald-700 border-emerald-200 ml-2 flex-shrink-0">
                          {product.coverage}
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-8 max-w-3xl mx-auto border border-emerald-100">
            <h3 className="mb-3">Questions sur les Produits ?</h3>
            <p className="text-slate-600 mb-6">
              Notre équipe technique vous conseille dans le choix des produits et vous aide à 
              calculer les quantités exactes nécessaires pour votre projet de moquette de pierre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-8 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Contacter un Conseiller
              </button>
              <button 
                onClick={() => onNavigate?.('calculator')}
                className="px-8 py-3 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-colors border-2 border-slate-200 hover:border-emerald-300"
              >
                Calculer les Quantités
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Product Details Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProduct.name}</DialogTitle>
                <DialogDescription>
                  {selectedProduct.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Product Image */}
                <div className="relative h-80 rounded-xl overflow-hidden bg-slate-100">
                  {selectedProduct.color && selectedProduct.id <= 7 ? (
                    <div 
                      className="w-full h-full"
                      style={{ backgroundColor: selectedProduct.color }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/10" />
                    </div>
                  ) : (
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <Badge className="absolute top-4 right-4 bg-white text-slate-900 border-slate-200 text-base">
                    {selectedProduct.category}
                  </Badge>
                </div>

                {/* Description */}
                <div>
                  <h3 className="mb-2">Description</h3>
                  <p className="text-slate-600">{selectedProduct.description}</p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-sm text-slate-600 mb-1">Conditionnement</p>
                    <p>{selectedProduct.packaging}</p>
                  </div>
                  {selectedProduct.coverage && (
                    <div className="bg-slate-50 p-4 rounded-xl">
                      <p className="text-sm text-slate-600 mb-1">Rendement</p>
                      <p className="text-emerald-600">{selectedProduct.coverage}</p>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div>
                  <h3 className="mb-3">Caractéristiques</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProduct.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 bg-emerald-50 p-3 rounded-lg">
                        <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applications */}
                <div>
                  <h3 className="mb-3">Applications</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.applications.map((app, i) => (
                      <Badge key={i} className="bg-blue-100 text-blue-800 border-blue-200">
                        {app}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-emerald-600 to-blue-600 p-6 rounded-xl text-white">
                  <h3 className="mb-2 text-white">Commander ce Produit</h3>
                  <p className="text-white/90 mb-4">
                    Contactez-nous pour obtenir un devis personnalisé et connaître nos délais de livraison.
                  </p>
                  <button 
                    onClick={() => onNavigate?.('contact')}
                    className="px-6 py-3 bg-white text-emerald-600 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    Demander un Devis
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
