import { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Check, Download, Share2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

// 🏗️ Builder.io Props Interface
interface ColorItem {
  name: string;
  description: string;
  image: string;
  hex: string;
  gradient: string;
  popularity: number;
  vibe: string;
  projects: number;
}

interface ColorGalleryProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  colors?: ColorItem[];
}

// Données par défaut (fallback si Builder.io ne fournit pas les données)
const defaultColors: ColorItem[] = [
  {
    name: 'Blanc Carrare',
    description: 'L\'incarnation de la pureté et du design minimaliste',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Blanc-de-Carrare-scaled.jpg',
    hex: '#F5F5F0',
    gradient: 'from-slate-100 to-white',
    popularity: 95,
    vibe: '✨ Élégance Intemporelle',
    projects: 1847
  },
  {
    name: 'Jaune de Sienne',
    description: 'Palette chaude évoquant l\'authenticité de la Toscane',
    image: 'https://packity.ma/wp-content/uploads/2025/11/jaune-de-sienne-scaled.jpg',
    hex: '#E3B778',
    gradient: 'from-yellow-200 to-amber-300',
    popularity: 78,
    vibe: '☀️ Chaleur Méditerranéenne',
    projects: 756
  },
  {
    name: 'Brèche Pernice',
    description: 'Mélange subtil de tons crème, beige et rosés',
    image: 'https://packity.ma/wp-content/uploads/2025/11/breche-pernice-scaled.jpg',
    hex: '#E5D5B8',
    gradient: 'from-orange-200 to-amber-400',
    popularity: 72,
    vibe: '🏜️ Caractère Naturel',
    projects: 634
  },
  {
    name: 'Rouge de Vérone',
    description: 'Teinte terre cuite riche inspirée du marbre italien',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Rouge-de-verone-scaled.jpg',
    hex: '#C0504D',
    gradient: 'from-red-300 to-orange-400',
    popularity: 68,
    vibe: '🌅 Passion Italienne',
    projects: 512
  },
  {
    name: 'Gris Original',
    description: 'Gris intemporel s\'harmonisant avec toutes architectures',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Gris-original-scaled.jpg',
    hex: '#6B7280',
    gradient: 'from-slate-300 to-slate-400',
    popularity: 92,
    vibe: '🏙️ Minimalisme Chic',
    projects: 1564
  },
  {
    name: 'Noir Ébène',
    description: 'Noir profond pour un design sophistiqué et audacieux',
    image: 'https://packity.ma/wp-content/uploads/2025/11/noir-Ebene-resistone-scaled.jpg',
    hex: '#1a1a1a',
    gradient: 'from-slate-800 to-slate-900',
    popularity: 88,
    vibe: '🖤 Sophistication Urbaine',
    projects: 1203
  },
  {
    name: 'Noir Basalte',
    description: 'Basalte d\'un noir pur avec résistance exceptionnelle',
    image: 'https://packity.ma/wp-content/uploads/2025/11/noir_Plan-de-travail-1-scaled.jpg',
    hex: '#0a0a0a',
    gradient: 'from-slate-900 to-black',
    popularity: 85,
    vibe: '⚡ Modernité Affirmée',
    projects: 987
  }
];

export function ColorGallery({ 
  title = "La Nature comme Palette",
  subtitle = "Granulats de marbre et pierre sélectionnés, lavés et calibrés. La transparence totale de notre résine aliphatique garantit une couleur stable pendant des décennies.",
  badgeText = "7 Couleurs de Pierre Naturelle",
  colors = defaultColors 
}: ColorGalleryProps = {}) {
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [savedColors, setSavedColors] = useState<string[]>([]);

  const handleSaveColor = (colorName: string) => {
    if (!savedColors.includes(colorName)) {
      setSavedColors([...savedColors, colorName]);
      toast.success(`${colorName} ajouté à votre palette!`, {
        description: '+5 points créativité'
      });
    }
  };

  const handleDownloadNuancier = () => {
    // Simuler le téléchargement d'un PDF
    const link = document.createElement('a');
    link.href = '#'; // Dans une vraie implémentation, mettre l'URL du PDF
    link.download = 'Resistone-Nuancier-Couleurs.pdf';
    
    toast.success('Nuancier téléchargé! 📥', {
      description: 'Le PDF complet est prêt (simulation)',
      action: {
        label: 'Ouvrir',
        onClick: () => window.open('/resistone-nuancier.pdf', '_blank')
      }
    });
  };

  const handleShare = () => {
    const selectedColorsText = savedColors.length > 0 
      ? savedColors.join(', ') 
      : selectedColor.name;
    
    // Créer un lien avec les couleurs en paramètres
    const baseUrl = window.location.origin + window.location.pathname;
    const colorsParam = encodeURIComponent(selectedColorsText);
    const shareUrl = `${baseUrl}?selection=${colorsParam}`;
    
    // Message WhatsApp simplifié pour un meilleur preview
    const shareMessage = `🎨 Regardez ma sélection de couleurs Resistone:\n${selectedColorsText}\n\n${shareUrl}`;
    
    // Encoder le message pour WhatsApp
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    
    // Ouvrir WhatsApp dans un nouvel onglet
    window.open(whatsappUrl, '_blank');
    
    toast.success('WhatsApp ouvert! 💬', {
      description: 'Partagez votre sélection de couleurs'
    });
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
            <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700" />
            <span className="text-amber-900 text-sm sm:text-base">{badgeText}</span>
          </div>
          
          <h2 className="mb-3 sm:mb-4">{title}</h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto px-2">
            {subtitle}
          </p>
        </motion.div>

        {/* Color Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12">
          {colors.map((color, index) => {
            const isSelected = selectedColor.name === color.name;
            const isSaved = savedColors.includes(color.name);

            return (
              <motion.div
                key={color.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedColor(color)}
                className="cursor-pointer"
              >
                <Card className={`p-2 sm:p-3 transition-all hover:shadow-lg ${
                  isSelected ? 'border-2 border-blue-500 shadow-xl' : 'border-slate-200'
                }`}>
                  <div className="w-full h-20 sm:h-24 rounded-lg mb-2 sm:mb-3 relative overflow-hidden group">
                    <img
                      src={color.image}
                      alt={color.name}
                      className="w-full h-full object-cover"
                    />
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/20"
                      >
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                        </div>
                      </motion.div>
                    )}

                    {isSaved && (
                      <div className="absolute top-1 right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                    )}
                  </div>

                  <h4 className="text-xs sm:text-sm mb-0.5 sm:mb-1 truncate">{color.name}</h4>
                  <p className="text-[10px] sm:text-xs text-slate-500">{color.projects} projets</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Color Detail */}
        <motion.div
          key={selectedColor.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
        >
          {/* Large Preview */}
          <Card className="p-4 sm:p-6 md:p-8">
            <div className="w-full h-48 sm:h-56 md:h-64 rounded-xl mb-4 sm:mb-6 relative overflow-hidden shadow-inner">
              <img
                src={selectedColor.image}
                alt={selectedColor.name}
                className="w-full h-full object-cover"
              />
              
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                <Badge className="bg-black/50 text-white border-white/30 backdrop-blur-sm text-xs sm:text-sm">
                  {selectedColor.vibe}
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div>
                <div className="text-[10px] sm:text-xs text-slate-500 mb-1">Code Couleur</div>
                <div className="text-xs sm:text-sm font-mono">{selectedColor.hex}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] sm:text-xs text-slate-500 mb-1">Popularité</div>
                <div className="text-xl sm:text-2xl text-blue-600">{selectedColor.popularity}%</div>
              </div>
            </div>

            <div className="h-1.5 sm:h-2 bg-slate-100 rounded-full overflow-hidden mb-4 sm:mb-6">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${selectedColor.popularity}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
              />
            </div>

            <Button
              onClick={() => handleSaveColor(selectedColor.name)}
              className="w-full text-sm sm:text-base"
              variant={savedColors.includes(selectedColor.name) ? 'secondary' : 'default'}
            >
              {savedColors.includes(selectedColor.name) ? (
                <>
                  <Check className="mr-2 w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Dans votre palette
                </>
              ) : (
                'Ajouter à ma palette'
              )}
            </Button>
          </Card>

          {/* Color Info */}
          <div className="p-2 sm:p-0">
            <h3 className="text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4">{selectedColor.name}</h3>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-4 sm:mb-6">{selectedColor.description}</p>

            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                  <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                </div>
                <div>
                  <strong className="block text-slate-900 mb-0.5 sm:mb-1 text-sm sm:text-base">Granulats Naturels Premium</strong>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base">Marbre et pierre calibrés 2-4mm, lavés et séchés</p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                  <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                </div>
                <div>
                  <strong className="block text-slate-900 mb-0.5 sm:mb-1 text-sm sm:text-base">Couleur Garantie Stable</strong>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base">Résine aliphatique 100% transparente, zéro jaunissement</p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                  <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                </div>
                <div>
                  <strong className="block text-slate-900 mb-0.5 sm:mb-1 text-sm sm:text-base">{selectedColor.projects}+ Projets Réalisés</strong>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base">Testé et approuvé par des milliers de propriétaires</p>
                </div>
              </div>
            </div>

            {/* Action Partage */}
            <div className="mt-4 sm:mt-6">
              <Button onClick={handleShare} className="w-full bg-blue-600 hover:bg-blue-700 text-sm sm:text-base">
                <Share2 className="mr-2 w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Partager ma Sélection
              </Button>
            </div>

          </div>
        </motion.div>

        {/* Gamification Progress */}
        {savedColors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 sm:mt-10 md:mt-12 text-center px-2"
          >
            <Card className="inline-block p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 max-w-full">
              <p className="text-xs sm:text-sm text-slate-600 mb-2">Votre Palette Personnalisée</p>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 flex-wrap">
                {savedColors.map((colorName, index) => {
                  const color = colors.find(c => c.name === colorName);
                  return color ? (
                    <div
                      key={index}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg border-2 border-white shadow-md overflow-hidden"
                      title={color.name}
                    >
                      <img
                        src={color.image}
                        alt={color.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : null;
                })}
              </div>
              <p className="text-xs sm:text-sm text-blue-900">
                <strong>{savedColors.length}</strong> couleur{savedColors.length > 1 ? 's' : ''} sauvegardée{savedColors.length > 1 ? 's' : ''}
                {savedColors.length >= 3 && ' - 🏆 Badge "Designer" débloqué!'}
              </p>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}
