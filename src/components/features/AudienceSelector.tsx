import { motion } from 'framer-motion';
import { Users, Building2, ArrowRight } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

interface AudienceSelectorProps {
  onSelectType: (type: 'b2c' | 'b2b') => void;
  currentType: 'b2c' | 'b2b' | null;
}

export function AudienceSelector({ onSelectType, currentType }: AudienceSelectorProps) {
  return (
    <section className="py-20 px-6 bg-white" id="audience-selector">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Resistone pour Tous les Projets</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Des particuliers aux architectes, Resistone s'adapte à tous les besoins. 
            Sélectionnez votre profil pour une expérience personnalisée.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* B2C Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card
              className={`p-8 cursor-pointer transition-all hover:shadow-2xl border-2 ${
                currentType === 'b2c'
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-slate-200 hover:border-blue-300'
              }`}
              onClick={() => onSelectType('b2c')}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl mb-2">Pour les Particuliers</h3>
                  <p className="text-slate-600">Sublimez vos espaces de vie</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {[
                  'Terrasses & Contours de Piscine',
                  'Allées & Entrées de Garage',
                  'Patios & Espaces Détente',
                  'Solutions Élégantes Sans Flaques'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-slate-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  currentType === 'b2c'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-slate-800 hover:bg-slate-900'
                }`}
              >
                Découvrir les Solutions
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </motion.div>

          {/* B2B Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card
              className={`p-8 cursor-pointer transition-all hover:shadow-2xl border-2 ${
                currentType === 'b2b'
                  ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                  : 'border-slate-200 hover:border-emerald-300'
              }`}
              onClick={() => onSelectType('b2b')}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-emerald-100 rounded-lg">
                  <Building2 className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-2xl mb-2">Pour les Professionnels</h3>
                  <p className="text-slate-600">Rejoignez notre réseau d'excellence</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {[
                  'Architectes & Paysagistes',
                  'Installateurs Certifiés',
                  'Revendeurs & Distributeurs',
                  'Fiches Techniques Complètes'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-slate-700">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  currentType === 'b2b'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-slate-800 hover:bg-slate-900'
                }`}
              >
                Accéder à l'Espace Pro
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </motion.div>
        </div>

        {currentType && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <p className="text-slate-600">
              ✓ Expérience personnalisée pour{' '}
              <strong className="text-slate-900">
                {currentType === 'b2c' ? 'les particuliers' : 'les professionnels'}
              </strong>{' '}
              activée
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
