import { motion } from 'framer-motion';
import { Home, Waves, TreePine, MoveVertical, Shield, Sparkles } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/features/figma/ImageWithFallback';
import { ApplicationsShowcase } from '../components/features/ApplicationsShowcase';
import { ColorGallery } from '../components/features/ColorGallery';
import { SocialProof } from '../components/features/SocialProof';
import { FAQ } from '../components/features/FAQ';
import { InstallationProcess } from '../components/features/InstallationProcess';

interface ParticuliersPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function ParticuliersPage({ onNavigate }: ParticuliersPageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://packity.ma/wp-content/uploads/2025/11/Resistone-transforme-vos-projets-en-realite-avec-style-et-performance.png"
            alt="Maison moderne avec terrasse Resistone"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 via-blue-800/40 to-transparent" />
        </div>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-1.5">
                Solutions pour Particuliers
              </Badge>
              <h1 className="text-white mb-6 max-w-3xl drop-shadow-lg">
                Sublimez Vos Espaces de Vie Extérieurs
              </h1>
              <p className="text-xl md:text-2xl text-white mb-10 max-w-2xl leading-relaxed drop-shadow-md">
                Terrasses élégantes, contours de piscine sécurisés, allées durables. 
                Resistone transforme vos projets en réalité avec style et performance.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                <Button 
                  size="lg" 
                  className="bg-white text-blue-900 hover:bg-blue-50 px-8 shadow-xl hover:shadow-2xl transition-all"
                  onClick={() => onNavigate('contact')}
                >
                  Demander un Devis Gratuit
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white bg-blue-900/30 hover:bg-white hover:text-blue-900 backdrop-blur-sm transition-all"
                  onClick={() => onNavigate('calculator')}
                >
                  Calculer Mes Besoins
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-12 text-white">
                <div className="space-y-1">
                  <div className="text-4xl md:text-5xl drop-shadow-lg">10 ans</div>
                  <div className="text-sm md:text-base text-white/80">Garantie Anti-Jaunissement</div>
                </div>
                <div className="space-y-1">
                  <div className="text-4xl md:text-5xl drop-shadow-lg">100%</div>
                  <div className="text-sm md:text-base text-white/80">Drainant & Antidérapant</div>
                </div>
                <div className="space-y-1">
                  <div className="text-4xl md:text-5xl drop-shadow-lg">4.8/5</div>
                  <div className="text-sm md:text-base text-white/80">Satisfaction Client</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Resistone for Your Home */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">Pourquoi Choisir Resistone Pour Votre Maison?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Cinq raisons qui font de Resistone le choix idéal pour vos espaces extérieurs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Sécurité Maximale',
                description: 'Surface naturellement antidérapante même mouillée. Parfait pour les enfants et les abords de piscine. Zéro glissade, tranquillité d\'esprit totale.',
                color: 'blue'
              },
              {
                icon: Sparkles,
                title: 'Beauté Durable',
                description: 'Garantie unique 10 ans anti-jaunissement. Notre résine aliphatique garde votre sol aussi beau qu\'au premier jour. Votre investissement protégé.',
                color: 'purple'
              },
              {
                icon: Waves,
                title: 'Fini les Flaques',
                description: '100% drainant. L\'eau s\'évacue instantanément. Votre terrasse est sèche en quelques minutes après la pluie. Confort et propreté garantis.',
                color: 'emerald'
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-8 h-full border-2 hover:border-blue-300 hover:shadow-xl transition-all">
                    <div className={
                      item.color === 'blue' ? 'inline-flex p-4 bg-blue-100 rounded-xl mb-6' :
                      item.color === 'purple' ? 'inline-flex p-4 bg-purple-100 rounded-xl mb-6' :
                      'inline-flex p-4 bg-emerald-100 rounded-xl mb-6'
                    }>
                      <Icon className={
                        item.color === 'blue' ? 'w-10 h-10 text-blue-600' :
                        item.color === 'purple' ? 'w-10 h-10 text-purple-600' :
                        'w-10 h-10 text-emerald-600'
                      } />
                    </div>
                    <h3 className="text-2xl mb-4">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Applications Showcase */}
      <ApplicationsShowcase userType="b2c" onNavigate={onNavigate} />

      {/* Colors */}
      <ColorGallery />

      {/* Benefits Detailed */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-blue-600">Avantages Exclusifs</Badge>
              <h2 className="mb-6">Un Sol Qui S'Adapte à Votre Vie</h2>
              
              <div className="space-y-6">
                {[
                  {
                    title: 'Entretien Ultra Simple',
                    desc: 'Un coup de jet d\'eau 1-2 fois par an. Pas de joints à récurer, pas de produits chimiques complexes. 10 minutes chrono pour un sol impeccable.'
                  },
                  {
                    title: 'Confort Pieds Nus',
                    desc: 'Texture douce et agréable sous les pieds. Ne retient pas la chaleur excessive en été. Vos enfants adorent jouer dessus.'
                  },
                  {
                    title: 'Résiste à Tout',
                    desc: 'Chlore et sel de piscine, gel et neige, barbecue et mobilier de jardin. Votre sol reste intact année après année.'
                  },
                  {
                    title: 'Valorise Votre Bien',
                    desc: 'Un aménagement extérieur premium augmente la valeur de votre propriété. Investissement rentable à long terme.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="text-lg mb-2">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://packity.ma/wp-content/uploads/2025/11/Notre-terrasse-est-devenue-notre-piece-preferee-de-la-maison.png"
                  alt="Famille profitant de leur terrasse Resistone"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                  <p className="text-white text-lg italic">
                    "Notre terrasse est devenue notre pièce préférée de la maison. 
                    Les enfants y jouent en toute sécurité et nous y passons toutes nos soirées d'été."
                  </p>
                  <p className="text-white/80 text-sm mt-2">- Famille Benali, Casablanca</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <SocialProof />

      {/* Installation Process */}
      <InstallationProcess onNavigate={onNavigate} />

      {/* FAQ */}
      <FAQ />

      {/* Final CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-6">Prêt à Transformer Votre Extérieur?</h2>
            <p className="text-2xl text-white/90 mb-8">
              Obtenez votre devis gratuit et sans engagement en 2 minutes
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-white text-blue-900 hover:bg-blue-50 px-12"
                onClick={() => onNavigate('contact')}
              >
                Demander Mon Devis
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-slate-900 hover:bg-white/10"
                onClick={() => onNavigate('calculator')}
              >
                Calculer Mes Besoins
              </Button>
            </div>

            <p className="text-white/70 text-sm mt-6">
              ✓ Réponse sous 24h ✓ Installateur certifié ✓ Garantie 10 ans
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
