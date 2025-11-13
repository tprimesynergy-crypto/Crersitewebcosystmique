import { motion } from 'framer-motion';
import { Award, Target, Users, Lightbulb, Shield, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/features/figma/ImageWithFallback';

export function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://packity.ma/wp-content/uploads/2025/11/pisscine-resitone-moquette-de-pierre-marbre-.jpg"
            alt="Notre histoire"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/70" />
        </div>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-white mb-6">Notre Histoire: De Resipro à Resistone</h1>
              <p className="text-2xl text-white/90 max-w-3xl leading-relaxed">
                15 ans d'expertise en résine haute performance au service de l'élégance architecturale
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">De la Performance Industrielle à l'Élégance Architecturale</h2>
            <p className="text-xl text-slate-600">
              Notre identité s'est construite sur une décennie d'exigence technique
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {[
                {
                  year: '2010',
                  title: 'La Naissance de Resipro',
                  description: 'Création de Resipro S.A.R.L. à Casablanca. Nous développons des formulations de résine haute performance pour les environnements industriels. Nos sols sont conçus pour résister à des sollicitations extrêmes: mécaniques, chimiques et thermiques.',
                  icon: Lightbulb,
                  color: 'blue'
                },
                {
                  year: '2015',
                  title: 'L\'Expertise Technique',
                  description: 'Après 5 ans de R&D intensive, Resipro devient une référence dans les revêtements industriels au Maroc. Nos sols équipent usines, entrepôts et ateliers. Cette maîtrise des polymères est le socle de notre fiabilité.',
                  icon: Award,
                  color: 'emerald'
                },
                {
                  year: '2018',
                  title: 'L\'Insight Décisif',
                  description: 'Nous identifions le problème majeur des sols décoratifs extérieurs: le jaunissement aux UV. Les solutions standards du marché utilisent des résines aromatiques qui se dégradent. C\'est le début du projet Resistone.',
                  icon: Target,
                  color: 'purple'
                },
                {
                  year: '2020',
                  title: 'La Naissance de Resistone',
                  description: 'Lancement de la ligne Resi Design avec Resistone comme produit phare. Notre innovation: une résine 100% polyuréthane aliphatique qui garantit une stabilité UV totale. Le marché n\'a jamais vu ça.',
                  icon: TrendingUp,
                  color: 'amber'
                },
                {
                  year: '2024',
                  title: 'L\'Excellence Aujourd\'hui',
                  description: 'Plus de 5000 projets réalisés, un réseau de partenaires certifiés en France et au Maroc, et une garantie 10 ans unique sur le marché. Resistone est devenu la référence premium de la moquette de pierre.',
                  icon: Shield,
                  color: 'green'
                }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-20"
                  >
                    <div className={
                      item.color === 'blue' ? 'absolute left-0 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg' :
                      item.color === 'emerald' ? 'absolute left-0 w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg' :
                      item.color === 'purple' ? 'absolute left-0 w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg' :
                      item.color === 'amber' ? 'absolute left-0 w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg' :
                      'absolute left-0 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg'
                    }>
                      <Icon className={
                        item.color === 'blue' ? 'w-8 h-8 text-blue-600' :
                        item.color === 'emerald' ? 'w-8 h-8 text-emerald-600' :
                        item.color === 'purple' ? 'w-8 h-8 text-purple-600' :
                        item.color === 'amber' ? 'w-8 h-8 text-amber-600' :
                        'w-8 h-8 text-green-600'
                      } />
                    </div>
                    
                    <Card className="p-6 hover:shadow-lg transition-all">
                      <Badge className={
                        item.color === 'blue' ? 'mb-3 bg-blue-600' :
                        item.color === 'emerald' ? 'mb-3 bg-emerald-600' :
                        item.color === 'purple' ? 'mb-3 bg-purple-600' :
                        item.color === 'amber' ? 'mb-3 bg-amber-600' :
                        'mb-3 bg-green-600'
                      }>{item.year}</Badge>
                      <h3 className="text-2xl mb-3">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-blue-600">Notre Mission</Badge>
              <h2 className="mb-6">L'Alliance de la Puissance et de l'Élégance</h2>
              <p className="text-xl text-slate-700 mb-6 leading-relaxed">
                Nous offrons un système de revêtement qui allie la <strong>"résistance de niveau industriel"</strong> 
                à <strong>"l'esthétique raffinée"</strong>.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Notre R&D s'est concentrée sur le développement de liants 100% polyuréthane aliphatiques, 
                la seule technologie capable de garantir une tenue parfaite aux UV et aux intempéries, 
                tout en offrant la souplesse et la résistance mécanique nécessaires.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ImageWithFallback
                src="https://packity.ma/wp-content/uploads/2025/11/resistone-gros-plan-texture-piscine-gris-fonce-arrondi.jpg.jpeg"
                alt="Laboratoire Resipro"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Nos Valeurs</h2>
            <p className="text-xl text-slate-600">
              Les principes qui guident chacune de nos décisions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Excellence Technique',
                desc: 'Zéro compromis sur la qualité. Nous utilisons exclusivement des matières premières premium et des formulations éprouvées.'
              },
              {
                icon: Users,
                title: 'Partenariat Durable',
                desc: 'Nous ne vendons pas, nous construisons des relations à long terme avec nos clients et partenaires.'
              },
              {
                icon: Lightbulb,
                title: 'Innovation Continue',
                desc: 'Notre laboratoire R&D ne cesse d\'améliorer nos formulations pour rester à la pointe de la technologie.'
              }
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-8 h-full text-center hover:shadow-xl transition-all">
                    <div className="inline-flex p-4 bg-blue-100 rounded-xl mb-6">
                      <Icon className="w-10 h-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl mb-4">{value.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{value.desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team & Location */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-blue-600">Notre Équipe au Maroc</Badge>
            <h2 className="mb-4">L'Équipe Resistone en Action</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Découvrez notre équipe d'experts lors de démonstrations techniques et nos premières réalisations
            </p>
          </motion.div>

          {/* Galerie Photos Équipe */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              {
                src: 'https://packity.ma/wp-content/uploads/2025/11/resistone-demonstration-technique-pose-moquette-salon.jpg.jpg',
                alt: 'Démonstration technique Resistone salon professionnel'
              },
              {
                src: 'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-beige-chaleureuse-motif-carre-jardin.jpg.jpg',
                alt: 'Terrasse beige chaleureuse avec motif carré'
              },
              {
                src: 'https://packity.ma/wp-content/uploads/2025/11/resist1-1-scaled.jpeg',
                alt: 'Première réalisation Resistone Maroc'
              },
              {
                src: 'https://packity.ma/wp-content/uploads/2025/11/resistone-gros-plan-texture-piscine-gris-fonce-arrondi.jpg.jpeg',
                alt: 'Gros plan texture Resistone plage de piscine'
              }
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
              <h3 className="text-2xl mb-6">Notre Équipe</h3>
              <div className="space-y-4 text-slate-700">
                <p className="leading-relaxed">
                  <strong>Ingénieurs chimistes</strong> spécialisés en polymères et formulation de résines
                </p>
                <p className="leading-relaxed">
                  <strong>Techniciens applicateurs</strong> experts dans les revêtements industriels et décoratifs
                </p>
                <p className="leading-relaxed">
                  <strong>Support commercial</strong> dédié pour accompagner architectes, installateurs et revendeurs
                </p>
                <p className="leading-relaxed">
                  <strong>Service client</strong> réactif pour le suivi de vos projets et le SAV
                </p>
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
              <h3 className="text-2xl mb-6">Notre Siège</h3>
              <div className="space-y-4">
                <p className="text-slate-300 leading-relaxed">
                  Resipro S.A.R.L. est basé à Casablanca, Maroc, au cœur du développement économique 
                  et industriel du pays.
                </p>
                <div className="p-4 bg-white/10 rounded-lg">
                  <p className="mb-1">402 Bd Zerktouni</p>
                  <p className="mb-1">20040 Casablanca</p>
                  <p>Maroc</p>
                </div>
                <p className="text-slate-300 text-sm">
                  Notre laboratoire de R&D et notre unité de production sont sur le même site, 
                  nous permettant un contrôle qualité total de nos formulations.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications & Stats */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-white mb-12">L'Excellence en Chiffres</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '15+', label: 'Années d\'Expertise' },
              { value: '5000+', label: 'Projets Réalisés' },
              { value: '98%', label: 'Clients Satisfaits' },
              { value: '10 ans', label: 'Garantie Unique' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl mb-3">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
