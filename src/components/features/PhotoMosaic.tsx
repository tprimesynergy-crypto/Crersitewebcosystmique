import { motion } from 'framer-motion';
import { Badge } from '../ui/badge';
import { Award, Shield, Sparkles, Heart } from 'lucide-react';

interface PhotoMosaicProps {
  onNavigate?: (page: string, slug?: string) => void;
}

const stats = [
  {
    icon: Award,
    value: '500+',
    label: 'Projets Réalisés',
    color: 'text-emerald-600'
  },
  {
    icon: Shield,
    value: '10 ans',
    label: 'Garantie',
    color: 'text-blue-600'
  },
  {
    icon: Sparkles,
    value: '30+',
    label: 'Couleurs',
    color: 'text-purple-600'
  },
  {
    icon: Heart,
    value: '100%',
    label: 'Clients Satisfaits',
    color: 'text-rose-600'
  },
];

export function PhotoMosaic({ onNavigate }: PhotoMosaicProps = {}) {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white border-0">
            Excellence & Savoir-Faire
          </Badge>
          <h2 className="mb-4">L'Art de la Moquette de Pierre</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Chaque projet est unique. Découvrez la diversité de nos réalisations à travers 
            la Côte d'Azur et laissez-vous inspirer pour votre futur espace.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-200 text-center"
            >
              <div className={`w-12 h-12 ${stat.color} bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <p className="text-3xl mb-1">{stat.value}</p>
              <p className="text-sm text-slate-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>



        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-emerald-600 to-blue-600 rounded-3xl p-12 text-center text-white relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <h2 className="mb-4 text-white">Votre Projet Mérite le Meilleur</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Plus de 500 clients nous font confiance. Rejoignez-les et transformez 
              votre espace avec la moquette de pierre Resistone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-8 py-4 bg-white text-emerald-600 rounded-xl hover:bg-slate-100 transition-colors shadow-xl"
              >
                Demander un Devis Gratuit
              </button>
              <button 
                onClick={() => {
                  const gallerySection = document.getElementById('gallery');
                  if (gallerySection) {
                    gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="px-8 py-4 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/30"
              >
                Voir Nos Réalisations
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Garantie 10 ans
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" />
                Certifié CE
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Résine aliphatique
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
