import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BeforeAfterGalleryProps {
  onNavigate?: (page: string, slug?: string) => void;
}

interface BeforeAfter {
  id: number;
  title: string;
  location: string;
  before: string;
  after: string;
  description: string;
  surface: string;
  duration: string;
}

const transformations: BeforeAfter[] = [
  {
    id: 1,
    title: 'Terrasse Rénovée',
    location: 'Rabat',
    before: 'old concrete patio',
    after: 'modern stone terrace',
    description: 'Transformation d\'une terrasse en béton vieillissante en magnifique surface drainante avec moquette de pierre.',
    surface: '45 m²',
    duration: '2 jours'
  }
];

export function BeforeAfterGallery({ onNavigate }: BeforeAfterGalleryProps = {}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAfter, setIsAfter] = useState(false);

  const current = transformations[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? transformations.length - 1 : prev - 1));
    setIsAfter(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === transformations.length - 1 ? 0 : prev + 1));
    setIsAfter(false);
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-blue-100 text-blue-800 border-blue-200">
            Transformations Avant/Après
          </Badge>
          <h2 className="mb-4">Des Résultats Spectaculaires</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Découvrez comment nous transformons des espaces ordinaires en véritables 
            œuvres d'art drainantes et durables.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Before/After Images */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                {/* Before Image */}
                <Card className="overflow-hidden">
                  <div className="relative h-80 bg-slate-200">
                    <ImageWithFallback
                      src="https://packity.ma/wp-content/uploads/2025/11/Decouvrez-comment-nous-transformons-des-espaces-ordinaires-en-veritables-oeuvres-dart-drainantes-et-durables.png"
                      alt={`Avant - ${current.title}`}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white border-0">
                      Avant
                    </Badge>
                  </div>
                </Card>

                {/* Arrow */}
                <div className="flex justify-center">
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center"
                  >
                    <ArrowRight className="w-6 h-6 text-white rotate-90" />
                  </motion.div>
                </div>

                {/* After Image */}
                <Card className="overflow-hidden">
                  <div className="relative h-80 bg-slate-200">
                    <ImageWithFallback
                      src="https://packity.ma/wp-content/uploads/2025/11/Transformation-dune-terrasse-en-beton-vieillissante-en-magnifique-surface-drainante-avec-moquette-de-pierre.png"
                      alt={`Après - ${current.title}`}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-500 text-white border-0">
                      Après
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-slate-100 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-slate-100 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div>
                <h3 className="mb-2">{current.title}</h3>
                <p className="text-slate-600">{current.location}</p>
              </div>

              <p className="text-lg text-slate-700">
                {current.description}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-slate-50">
                  <p className="text-sm text-slate-600 mb-1">Surface</p>
                  <p className="text-xl text-emerald-600">{current.surface}</p>
                </Card>
                <Card className="p-4 bg-slate-50">
                  <p className="text-sm text-slate-600 mb-1">Durée</p>
                  <p className="text-xl text-emerald-600">{current.duration}</p>
                </Card>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-xl">
                <h4 className="mb-3">Avantages de la Transformation</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-slate-700">Surface drainante 100% perméable</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-slate-700">Résine anti-jaunissement garantie 10 ans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-slate-700">Installation rapide sans gros travaux</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-slate-700">Entretien minimal et facile</span>
                  </li>
                </ul>
              </div>

              <button 
                onClick={() => onNavigate?.('contact')}
                className="w-full px-8 py-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-lg"
              >
                Transformer Mon Espace
              </button>
            </motion.div>
          </AnimatePresence>
        </div>



        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          <Card className="p-6 text-center bg-gradient-to-br from-emerald-50 to-white border-emerald-200">
            <p className="text-4xl mb-2 text-emerald-600">500+</p>
            <p className="text-slate-600">Rénovations Réussies</p>
          </Card>
          <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-white border-blue-200">
            <p className="text-4xl mb-2 text-blue-600">2-5 jours</p>
            <p className="text-slate-600">Délai Moyen d'Installation</p>
          </Card>
          <Card className="p-6 text-center bg-gradient-to-br from-purple-50 to-white border-purple-200">
            <p className="text-4xl mb-2 text-purple-600">10 ans</p>
            <p className="text-slate-600">Garantie Anti-Jaunissement</p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
