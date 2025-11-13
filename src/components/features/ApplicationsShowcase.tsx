import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, Home, TreePine, MoveVertical, Heart, Star, TrendingUp } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface ApplicationsShowcaseProps {
  userType: 'b2c' | 'b2b' | null;
  onNavigate?: (page: string, slug?: string) => void;
}

const applications = [
  {
    id: 'piscine',
    icon: Waves,
    title: 'Contours de Piscine',
    subtitle: 'Élégance & Sécurité',
    description: 'L\'application reine de Resistone. Naturellement antidérapant même mouillé, drainage instantané, résistance au chlore et au sel.',
    image: 'luxury pool deck',
    benefits: ['Zéro Glissade', 'Pas de Flaque', 'Pieds Nus Confort'],
    popularity: 98,
    dreamFactor: 'Imaginez-vous au bord de votre piscine, les pieds sur une surface douce et sécurisée...'
  },
  {
    id: 'terrasse',
    icon: Home,
    title: 'Terrasses & Patios',
    subtitle: 'Votre Salon en Plein Air',
    description: 'Surface uniforme et prestigieuse, sans joints qui s\'encrassent. Confort sous les pieds nus, design personnalisable à l\'infini.',
    image: 'modern terrace design',
    benefits: ['Sans Joints', 'Design Unique', 'Facile à Nettoyer'],
    popularity: 95,
    dreamFactor: 'Vos soirées d\'été sur une terrasse qui fait l\'admiration de tous vos invités...'
  },
  {
    id: 'allee',
    icon: TreePine,
    title: 'Allées & Accès Carrossable',
    subtitle: 'Une Entrée Remarquable',
    description: 'Système carrossable 2.4cm. Résiste au passage et stationnement de véhicules. Fini les ornières et les flaques disgracieuses.',
    image: 'driveway entrance modern',
    benefits: ['Carrossable', 'Esthétique', 'Durable 20 ans'],
    popularity: 87,
    dreamFactor: 'L\'entrée de votre propriété qui reflète votre réussite et votre bon goût...'
  },
  {
    id: 'escalier',
    icon: MoveVertical,
    title: 'Escaliers & Rénovation',
    subtitle: 'La Solution Polyvalente',
    description: 'S\'adapte aux inclinaisons et surfaces verticales. Idéal pour rénover un escalier béton fissuré ou un carrelage vieillissant.',
    image: 'outdoor stairs modern',
    benefits: ['Antidérapant+', 'Rénove', 'Sans Démolition'],
    popularity: 82,
    dreamFactor: 'Transformez votre vieil escalier en élément design qui valorise votre maison...'
  }
];

export function ApplicationsShowcase({ userType, onNavigate }: ApplicationsShowcaseProps) {
  const [selectedApp, setSelectedApp] = useState(applications[0]);
  const [likedApps, setLikedApps] = useState<string[]>([]);

  const handleLike = (appId: string) => {
    if (likedApps.includes(appId)) {
      setLikedApps(likedApps.filter(id => id !== appId));
    } else {
      setLikedApps([...likedApps, appId]);
      toast.success('Ajouté à vos favoris! 🎉', {
        description: '+10 points inspiration'
      });
    }
  };

  return (
    <section className="py-20 px-6 bg-white" id="applications">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Vos Projets, Notre Passion</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Découvrez comment Resistone transforme chaque espace en une œuvre d'art fonctionnelle
          </p>
        </motion.div>

        {/* Application Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {applications.map((app, index) => {
            const Icon = app.icon;
            const isSelected = selectedApp.id === app.id;
            const isLiked = likedApps.includes(app.id);

            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className={`p-4 cursor-pointer transition-all relative overflow-hidden ${
                    isSelected
                      ? 'border-2 border-blue-500 shadow-lg bg-blue-50'
                      : 'hover:border-blue-300 hover:shadow-md'
                  }`}
                  onClick={() => setSelectedApp(app)}
                >
                  <div className="absolute top-2 right-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(app.id);
                      }}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isLiked ? 'fill-red-500 text-red-500' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  </div>

                  <div className={`p-2 rounded-lg mb-3 inline-flex ${
                    isSelected ? 'bg-blue-600' : 'bg-slate-100'
                  }`}>
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-slate-600'}`} />
                  </div>

                  <h3 className="text-lg mb-1">{app.title}</h3>
                  <p className="text-sm text-slate-600">{app.subtitle}</p>

                  {/* Popularity Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span>Popularité</span>
                      <span>{app.popularity}%</span>
                    </div>
                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${app.popularity}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Application Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedApp.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <ImageWithFallback
                src={
                  selectedApp.id === 'piscine' 
                    ? 'https://packity.ma/wp-content/uploads/2025/11/sol-moquette-en-pierre-pour-piscine-avec-resine-.png'
                    : selectedApp.id === 'terrasse'
                    ? 'https://packity.ma/wp-content/uploads/2025/11/terrasses-pations-resistone.png'
                    : selectedApp.id === 'allee'
                    ? 'https://packity.ma/wp-content/uploads/2025/11/moqtette-de-pierre-pour-garage-et-parking--e1762878964623.png'
                    : selectedApp.id === 'escalier'
                    ? 'https://packity.ma/wp-content/uploads/2025/11/resine-moquette-de-pierre-resistone.png'
                    : `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80`
                }
                alt={selectedApp.title}
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Dream Factor Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-0 left-0 right-0 p-6 text-white"
              >
                <p className="text-lg italic leading-relaxed">
                  "{selectedApp.dreamFactor}"
                </p>
              </motion.div>

              {/* Trending Badge */}
              {selectedApp.popularity > 90 && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  Tendance #1
                </div>
              )}
            </div>

            {/* Content */}
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
                Application Premium
              </Badge>

              <h3 className="text-2xl md:text-3xl mb-4">{selectedApp.title}</h3>
              <p className="text-xl text-slate-600 mb-6">{selectedApp.description}</p>

              {/* Benefits */}
              <div className="space-y-3 mb-8">
                {selectedApp.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Star className="w-4 h-4 text-green-600 fill-green-600" />
                    </div>
                    <span className="text-slate-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => onNavigate?.('contact')}
                >
                  Obtenir un Devis Gratuit
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => {
                    const gallerySection = document.getElementById('gallery');
                    if (gallerySection) {
                      gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  Voir la Galerie Photos
                </Button>
              </div>

              {/* Social Proof */}
              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[
                      'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBtYW4lMjBvdXRkb29yfGVufDF8fHx8MTc2Mjg3NDg2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                      'https://images.unsplash.com/photo-1717068342949-d596a0352889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwcGVvcGxlJTIwc21pbGluZ3xlbnwxfHx8fDE3NjI4NzQ4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                      'https://images.unsplash.com/photo-1758523670991-ee93bc48d81d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lb3duZXIlMjBoYXBweXxlbnwxfHx8fDE3NjI4NzQ4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                      'https://images.unsplash.com/photo-1609091289242-735df7a2207a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjB3b21hbiUyMG5hdHVyYWx8ZW58MXx8fHwxNzYyODc0ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
                    ].map((imageUrl, i) => (
                      <ImageWithFallback
                        key={i}
                        src={imageUrl}
                        alt={`Propriétaire ${i + 1}`}
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">
                      <strong className="text-slate-900">+2,847 propriétaires</strong> ont déjà choisi cette solution
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Gamification Achievement */}
        {likedApps.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full border-2 border-purple-200">
              <Star className="w-5 h-5 text-purple-600 fill-purple-600" />
              <span className="text-purple-900">
                <strong>Badge "Explorateur" débloqué!</strong> Vous avez aimé {likedApps.length} projets
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
