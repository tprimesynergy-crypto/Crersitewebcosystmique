import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Beaker, Shield } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function TechnologySection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-violet-100 px-4 py-2 rounded-full mb-4">
            <Beaker className="w-5 h-5 text-violet-700" />
            <span className="text-violet-900">Innovation Technologique</span>
          </div>
          
          <h2 className="mb-4">La Science Derrière la Beauté</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Pourquoi Resistone ne jaunira jamais, contrairement aux solutions standards du marché
          </p>
        </motion.div>

        {/* Comparison: Aromatique vs Aliphatique */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Bad: Aromatique */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 border-2 border-red-200 bg-red-50/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h3 className="text-2xl text-red-900">Résines "Aromatiques"</h3>
                  <p className="text-red-700">Époxy & PU Bas de Gamme</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    ❌
                  </div>
                  <div>
                    <strong className="block text-red-900 mb-1">Jaunissement Inévitable</strong>
                    <p className="text-sm text-red-700">Les cycles aromatiques réagissent aux UV et virent au jaune en quelques mois</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    ❌
                  </div>
                  <div>
                    <strong className="block text-red-900 mb-1">Dégradation Esthétique</strong>
                    <p className="text-sm text-red-700">Votre sol blanc devient ambré, votre investissement gâché</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    ❌
                  </div>
                  <div>
                    <strong className="block text-red-900 mb-1">95% du Marché</strong>
                    <p className="text-sm text-red-700">La majorité des moquettes de pierre utilisent ces résines bon marché</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 border-2 border-red-300 rounded-lg p-4">
                <p className="text-sm text-red-900">
                  <strong>⚠️ Avertissement:</strong> Si votre devis ne mentionne pas explicitement "Polyuréthane 100% Aliphatique", 
                  vous allez avoir un sol jauni dans 6 à 24 mois.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Good: Aliphatique */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 border-2 border-green-200 bg-green-50/50 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Badge className="bg-green-600 hover:bg-green-700">Solution Resistone</Badge>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-2xl text-green-900">Résine 100% Aliphatique</h3>
                  <p className="text-green-700">RESI BIND PU AL 2K</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <strong className="block text-green-900 mb-1">Stabilité UV Totale</strong>
                    <p className="text-sm text-green-700">Structure moléculaire stable sans cycles aromatiques, insensible aux rayons UV</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <strong className="block text-green-900 mb-1">Couleur Garantie 10 ans</strong>
                    <p className="text-sm text-green-700">Votre Blanc de Carrare restera blanc. Votre investissement protégé.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <strong className="block text-green-900 mb-1">Technologie Premium</strong>
                    <p className="text-sm text-green-700">Même technologie que les vernis automobiles et les ponts de bateaux</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 border-2 border-green-300 rounded-lg p-4">
                <p className="text-sm text-green-900">
                  <strong>✅ Notre Engagement:</strong> Resistone utilise EXCLUSIVEMENT du liant 100% Polyuréthane Aliphatique. 
                  Zéro compromis sur la qualité.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Technical Deep Dive */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 bg-gradient-to-br from-slate-50 to-blue-50">
            <Tabs defaultValue="system" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="system">Le Système Complet</TabsTrigger>
                <TabsTrigger value="process">Processus (2 Jours)</TabsTrigger>
                <TabsTrigger value="specs">Spécifications</TabsTrigger>
              </TabsList>

              <TabsContent value="system" className="space-y-6">
                <h3 className="text-2xl mb-4">Plus qu'un Produit: Un Système Multicouche</h3>
                
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { layer: '1', name: 'Support Béton', desc: 'Préparation mécanique, ponçage diamant' },
                    { layer: '2', name: 'Primaire X-947', desc: 'Imprégnation et liaison chimique' },
                    { layer: '3', name: 'Silice T1', desc: 'Griffe mécanique pour accroche' },
                    { layer: '4', name: 'Moquette de Pierre', desc: 'RESI BIND AL 2K + RESI PEBBLE' }
                  ].map((item, index) => (
                    <Card key={index} className="p-4 bg-white">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mb-3 text-xl">
                        {item.layer}
                      </div>
                      <h4 className="text-lg mb-2">{item.name}</h4>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="process" className="space-y-6">
                <h3 className="text-2xl mb-4">Installation Professionnelle en 2 Jours</h3>
                
                <div className="space-y-4">
                  {[
                    { day: 'Jour 1', title: 'Préparation & Couche d\'Accroche', steps: [
                      'Diagnostic du support (propre, sec, cohésif)',
                      'Préparation mécanique (ponçage diamant)',
                      'Application primaire RESIPRO X-947',
                      'Saupoudrage silice T1 à refus',
                      'Séchage 4-6 heures, aspiration excédent'
                    ]},
                    { day: 'Jour 2', title: 'Moquette de Pierre', steps: [
                      'Mélange RESI BIND AL 2K + granulats (ratio 5%)',
                      'Malaxage en bétonnière pour enrobage parfait',
                      'Application à épaisseur désirée (1.2 ou 2.4cm)',
                      'Lissage à la truelle pour finition impeccable',
                      'Durcissement 24h, mise en service 48h'
                    ]}
                  ].map((phase, index) => (
                    <Card key={index} className="p-6 bg-white">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge className="bg-blue-600">{phase.day}</Badge>
                        <h4 className="text-xl">{phase.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {phase.steps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-700">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-blue-600 text-sm">
                              {i + 1}
                            </div>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="specs" className="space-y-6">
                <h3 className="text-2xl mb-4">Spécifications Techniques</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-white">
                    <h4 className="text-lg mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      Système Piéton
                    </h4>
                    <table className="w-full text-sm">
                      <tbody className="divide-y">
                        <tr>
                          <td className="py-2 text-slate-600">Épaisseur</td>
                          <td className="py-2 text-right">1.0 - 1.2 cm</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Usage</td>
                          <td className="py-2 text-right">Piéton, Terrasses, Piscines</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Primaire</td>
                          <td className="py-2 text-right">0.25 kg/m²</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Silice</td>
                          <td className="py-2 text-right">1.50 kg/m²</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Liant</td>
                          <td className="py-2 text-right">1.00 kg/m²</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Granulats</td>
                          <td className="py-2 text-right">20 kg/m²</td>
                        </tr>
                      </tbody>
                    </table>
                  </Card>

                  <Card className="p-6 bg-white">
                    <h4 className="text-lg mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      Système Carrossable
                    </h4>
                    <table className="w-full text-sm">
                      <tbody className="divide-y">
                        <tr>
                          <td className="py-2 text-slate-600">Épaisseur</td>
                          <td className="py-2 text-right">2.4 cm</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Usage</td>
                          <td className="py-2 text-right">Voitures, Parkings, Allées</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Primaire</td>
                          <td className="py-2 text-right">0.25 kg/m²</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Silice</td>
                          <td className="py-2 text-right">1.50 kg/m²</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Liant</td>
                          <td className="py-2 text-right">2.00 kg/m²</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-600">Granulats</td>
                          <td className="py-2 text-right">40 kg/m²</td>
                        </tr>
                      </tbody>
                    </table>
                  </Card>
                </div>

                <Card className="p-6 bg-gradient-to-r from-violet-50 to-purple-50 border-2 border-violet-200">
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-lg mb-2 text-violet-900">Ratio Critique: 5% de Liant</h4>
                      <p className="text-sm text-violet-700 mb-3">
                        Le respect strict du ratio 5% (liant/granulats) est la clé de la réussite. 
                        Un surdosage peut provoquer du moussage, un sous-dosage entraîne une faible cohésion.
                      </p>
                      <p className="text-sm text-violet-900">
                        <strong>C'est pourquoi seuls nos installateurs certifiés peuvent garantir une pose parfaite.</strong>
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
