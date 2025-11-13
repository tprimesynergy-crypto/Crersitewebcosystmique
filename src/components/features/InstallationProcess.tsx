import { motion } from 'framer-motion';
import { Check, Clock, Users, Award } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { useState } from 'react';

const steps = [
  {
    number: 1,
    title: 'Demande de Devis Gratuit',
    description: 'Remplissez notre formulaire en 2 minutes. Photos de votre projet bienvenues.',
    duration: '2 min',
    icon: '📝'
  },
  {
    number: 2,
    title: 'Visite Technique',
    description: 'Un installateur agréé Resistone visite votre chantier, prend les mesures et évalue le support.',
    duration: '1-2 jours',
    icon: '📐'
  },
  {
    number: 3,
    title: 'Devis Détaillé',
    description: 'Vous recevez un devis précis avec métrés, choix de couleurs et planning d\'intervention.',
    duration: '24-48h',
    icon: '💼'
  },
  {
    number: 4,
    title: 'Jour 1: Préparation',
    description: 'Préparation du support, application du primaire et de la silice. La base de la réussite.',
    duration: '1 jour',
    icon: '🔨'
  },
  {
    number: 5,
    title: 'Jour 2: Application',
    description: 'Mélange et application de la moquette de pierre. Finition soignée par nos experts.',
    duration: '1 jour',
    icon: '🎨'
  },
  {
    number: 6,
    title: 'Réception & Garantie',
    description: 'Mise en service 48h après. Vous recevez votre certificat de garantie 10 ans.',
    duration: '48h',
    icon: '✨'
  }
];

interface InstallationProcessProps {
  onNavigate?: (page: string, slug?: string) => void;
}

export function InstallationProcess({ onNavigate }: InstallationProcessProps = {}) {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">De Votre Projet à Votre Rêve: 6 Étapes Simples</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Un processus transparent et maîtrisé, de votre premier contact jusqu'à la réception de votre sol
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-600">Votre Progression</span>
            <span className="text-sm">
              Étape {currentStep + 1} / {steps.length}
            </span>
          </div>
          <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onViewportEnter={() => setCurrentStep(index)}
            >
              <Card 
                className={`p-6 h-full transition-all cursor-pointer ${
                  currentStep >= index
                    ? 'border-2 border-blue-500 shadow-lg bg-blue-50'
                    : 'hover:shadow-md hover:border-blue-200'
                }`}
                onClick={() => setCurrentStep(index)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 ${
                    currentStep >= index ? 'bg-blue-600 text-white' : 'bg-slate-100'
                  }`}>
                    {currentStep > index ? <Check className="w-6 h-6" /> : step.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg">Étape {step.number}</h3>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        {step.duration}
                      </div>
                    </div>
                    <h4 className="text-xl mb-2">{step.title}</h4>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed">{step.description}</p>

                {currentStep > index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 pt-4 border-t border-blue-200"
                  >
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <Check className="w-4 h-4" />
                      Étape complétée
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Certified Installer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-600 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl">Installateurs Certifiés</h3>
            </div>
            <p className="text-slate-600">
              Tous nos partenaires sont formés et certifiés par Resistone. Ils maîtrisent le ratio critique de 5% 
              et les techniques de pose garantissant un résultat parfait.
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-600 rounded-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl">Garantie 10 ans</h3>
            </div>
            <p className="text-slate-600">
              Une pose par un installateur agréé vous donne accès à notre garantie décennale anti-jaunissement. 
              Votre investissement est protégé.
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-600 rounded-lg">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl">Qualité Assurée</h3>
            </div>
            <p className="text-slate-600">
              Nous ne vendons pas des seaux, nous livrons un système complet. 
              Du diagnostic jusqu'au service après-vente, vous êtes accompagné.
            </p>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 px-12"
            onClick={() => onNavigate?.('contact')}
          >
            Démarrer Mon Projet Gratuitement
          </Button>
          <p className="text-sm text-slate-500 mt-4">
            ✓ Devis gratuit ✓ Sans engagement ✓ Réponse sous 24h
          </p>
        </motion.div>
      </div>
    </section>
  );
}
