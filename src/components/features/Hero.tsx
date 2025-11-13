import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Play, Award } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

// 🏗️ Builder.io Props Interface
interface HeroProps {
  // Navigation
  onNavigate?: (page: string, slug?: string) => void;
  
  // Content (Editable via Builder.io)
  badgeText?: string;
  title?: string;
  subtitle?: string;
  ctaPrimaryText?: string;
  ctaSecondaryText?: string;
  
  // Images (Carousel)
  images?: Array<{
    src: string;
    alt: string;
  }>;
  
  // Trust Indicators
  stats?: Array<{
    value: string;
    label: string;
  }>;
  
  // Logo
  logoUrl?: string;
}

export function Hero({ 
  onNavigate,
  badgeText = "Garantie 10 ans Anti-Jaunissement",
  title = "L'Architecte de Vos Sols",
  subtitle = "Le revêtement de sol drainant qui fusionne design minéral et résine haute performance. Sans flaques. Sans joints. Sans jaunissement. Transformez vos espaces extérieurs en œuvres d'art durables.",
  ctaPrimaryText = "Découvrir Resistone",
  ctaSecondaryText = "Contactez-Nous",
  logoUrl = "https://packity.ma/wp-content/uploads/2025/11/logo-resistone1-1.png",
  images = [
    { src: 'https://packity.ma/wp-content/uploads/2025/11/LArchitecte-de-Vos-Sols.png', alt: 'luxury pool terrace' },
    { src: 'https://packity.ma/wp-content/uploads/2025/11/pisscine-resitone-moquette-de-pierre-marbre-.jpg', alt: 'modern patio stone' },
    { src: 'https://packity.ma/wp-content/uploads/2025/11/moquette-resine-de-pierre-pour-exteiru-maison-.jpg', alt: 'contemporary driveway' },
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80', alt: 'garden pathway design' }
  ],
  stats = [
    { value: '15+', label: 'Années d\'Expertise' },
    { value: '5000+', label: 'Projets Réalisés' },
    { value: '100%', label: 'Drainant' },
    { value: '4.8/5', label: 'Satisfaction Client' }
  ]
}: HeroProps = {}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative h-[100dvh] min-h-[500px] sm:min-h-[600px] w-full overflow-hidden">
      {/* Background Image Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={images[currentImageIndex]?.src || images[0].src}
            alt={images[currentImageIndex]?.alt || 'Resistone flooring'}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-3 sm:px-4 md:px-6 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ImageWithFallback 
              src={logoUrl} 
              alt="Resistone Logo" 
              className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto" 
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden md:flex gap-4 lg:gap-6 items-center"
          >
            <button 
              onClick={() => onNavigate?.('particuliers')} 
              className="text-white text-sm lg:text-base hover:text-blue-300 transition-colors"
            >
              Particuliers
            </button>
            <button 
              onClick={() => onNavigate?.('professionnels')} 
              className="text-white text-sm lg:text-base hover:text-blue-300 transition-colors"
            >
              Professionnels
            </button>
            <Button 
              variant="outline" 
              size="sm"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 text-sm lg:text-base"
              onClick={() => onNavigate?.('contact')}
            >
              Contact
            </Button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center pt-20 sm:pt-0">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 border border-white/20"
            >
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 flex-shrink-0" />
              <span className="text-white text-xs sm:text-sm">{badgeText}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white mb-4 sm:mb-6"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: subtitle }}
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4"
            >
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 w-full sm:w-auto"
                onClick={scrollToContent}
              >
                {ctaPrimaryText}
                <ArrowDown className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm w-full sm:w-auto"
                onClick={() => onNavigate?.('contact')}
              >
                <Play className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                {ctaSecondaryText}
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-8 sm:mt-12 grid grid-cols-2 sm:flex sm:flex-wrap gap-4 sm:gap-6 md:gap-8 text-white/80"
            >
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-xl sm:text-2xl md:text-3xl text-white mb-1">{stat.value}</div>
                  <div className="text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={scrollToContent}
        className="hidden sm:flex absolute bottom-12 md:bottom-8 left-1/2 -translate-x-1/2 z-10 text-white flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-sm">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown className="w-6 h-6 group-hover:text-blue-300 transition-colors" />
        </motion.div>
      </motion.button>

      {/* Image Indicators */}
      <div className="absolute bottom-6 sm:bottom-20 md:bottom-8 right-3 sm:right-4 md:right-8 z-10 flex gap-1.5 sm:gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-1.5 sm:h-2 rounded-full transition-all ${
              index === currentImageIndex ? 'bg-white w-6 sm:w-8' : 'bg-white/50 w-1.5 sm:w-2'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
