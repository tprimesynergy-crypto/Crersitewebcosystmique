import { motion } from 'framer-motion';
import { Droplets, Shield, Zap, Sparkles, Mountain } from 'lucide-react';
import { Card } from '../ui/card';

interface ProductPillarsProps {
  userType: 'b2c' | 'b2b' | null;
}

const pillars = [
  {
    icon: Droplets,
    title: '100% DRAINANT',
    descriptionB2C: 'Fini les flaques! L\'eau traverse instantanément le revêtement grâce aux vides entre les galets. Votre terrasse est sèche en quelques minutes après la pluie.',
    descriptionB2B: 'Perméabilité optimale pour la gestion des eaux pluviales (HQE). Structure ouverte évacuant 100% de l\'eau. Idéal pour la désimperméabilisation des surfaces.',
    color: 'blue'
  },
  {
    icon: Shield,
    title: 'DURABLE',
    descriptionB2C: 'Conçu pour tous les climats: résiste au gel, au sel, aux UV et aux intempéries. La pierre naturelle ne s\'use jamais. Durée de vie 15-20 ans minimum.',
    descriptionB2B: 'Résistance aux cycles gel/dégel garantie. Testé en environnements salins et pluies intenses. Conformité codes du bâtiment. Stabilité dimensionnelle.',
    color: 'emerald'
  },
  {
    icon: Zap,
    title: 'ANTIDÉRAPANT',
    descriptionB2C: 'Sécurité maximale même mouillé. La texture naturelle de la pierre offre une adhérence supérieure. Parfait pour les contours de piscine et les familles.',
    descriptionB2B: 'Granulométrie 2-4mm certifiée antidérapante. Conformité PMR. Adhérence permanente en conditions humides. Idéal escaliers et rampes d\'accès.',
    color: 'amber'
  },
  {
    icon: Sparkles,
    title: 'SANS JAUNISSEMENT',
    descriptionB2C: 'Notre engagement unique: garantie 10 ans! La résine polyuréthane aliphatique ne jaunit JAMAIS au soleil. Votre sol reste aussi beau qu\'au premier jour.',
    descriptionB2B: 'Technologie 100% PU Aliphatique (RESI BIND AL 2K). Stabilité UV totale. Spécifier: "Liant aliphatique non jaunissant" dans vos CCTP pour exclure les époxy.',
    color: 'violet'
  },
  {
    icon: Mountain,
    title: 'RÉSISTANT',
    descriptionB2C: 'Du salon de jardin à la voiture. Système piéton (1,2cm) pour terrasses. Système carrossable (2,4cm) pour allées et parkings. Solidité structurelle garantie.',
    descriptionB2B: 'Épaisseurs personnalisées: 1,2cm piéton (20kg/m²) - 2,4cm carrossable (40kg/m²). Liant polymère haute performance. Résistance mécanique et chimique.',
    color: 'slate'
  }
];

export function ProductPillars({ userType }: ProductPillarsProps) {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Les 5 Piliers de l'Excellence Resistone</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Une technologie de pointe qui redéfinit les standards des revêtements extérieurs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const description = userType === 'b2b' ? pillar.descriptionB2B : pillar.descriptionB2C;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-all border-2 hover:border-blue-200 group">
                  <div className={
                    pillar.color === 'blue' ? 'inline-flex p-3 bg-blue-100 rounded-lg mb-4 group-hover:scale-110 transition-transform' :
                    pillar.color === 'emerald' ? 'inline-flex p-3 bg-emerald-100 rounded-lg mb-4 group-hover:scale-110 transition-transform' :
                    pillar.color === 'purple' ? 'inline-flex p-3 bg-purple-100 rounded-lg mb-4 group-hover:scale-110 transition-transform' :
                    pillar.color === 'amber' ? 'inline-flex p-3 bg-amber-100 rounded-lg mb-4 group-hover:scale-110 transition-transform' :
                    'inline-flex p-3 bg-slate-100 rounded-lg mb-4 group-hover:scale-110 transition-transform'
                  }>
                    <Icon className={
                      pillar.color === 'blue' ? 'w-8 h-8 text-blue-600' :
                      pillar.color === 'emerald' ? 'w-8 h-8 text-emerald-600' :
                      pillar.color === 'purple' ? 'w-8 h-8 text-purple-600' :
                      pillar.color === 'amber' ? 'w-8 h-8 text-amber-600' :
                      'w-8 h-8 text-slate-600'
                    } />
                  </div>
                  
                  <h3 className="text-xl mb-3">{pillar.title}</h3>
                  
                  <p className="text-slate-600 leading-relaxed">
                    {description}
                  </p>

                  {index === 3 && (
                    <div className="mt-4 inline-flex items-center gap-2 bg-violet-100 px-3 py-1 rounded-full text-sm text-violet-700">
                      <Shield className="w-4 h-4" />
                      Garantie 10 ans
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Achievement Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 px-6 py-3 rounded-full">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-blue-900">
              <strong>+20 points de connaissance!</strong> Vous maîtrisez maintenant les 5 piliers Resistone
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
