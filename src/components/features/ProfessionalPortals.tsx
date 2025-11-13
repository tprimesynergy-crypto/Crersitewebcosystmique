import { motion } from 'framer-motion';
import { Ruler, Wrench, Package, Download, FileText, Award } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';

interface ProfessionalPortalsProps {
  onNavigate?: (page: string, slug?: string) => void;
}

export function ProfessionalPortals({ onNavigate }: ProfessionalPortalsProps = {}) {
  return (
    <section className="py-20 px-6 bg-slate-900 text-white" id="professionnels">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-emerald-600 hover:bg-emerald-700">Espace Professionnel</Badge>
          <h2 className="mb-4 text-white">L'Écosystème Professionnel Resistone</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Rejoignez un réseau d'excellence. Ressources techniques, formation certifiante, support chantier.
          </p>
        </motion.div>

        <Tabs defaultValue="architects" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-slate-800">
            <TabsTrigger value="architects">Architectes & Paysagistes</TabsTrigger>
            <TabsTrigger value="installers">Installateurs</TabsTrigger>
            <TabsTrigger value="resellers">Revendeurs</TabsTrigger>
          </TabsList>

          {/* Architects Tab */}
          <TabsContent value="architects">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 bg-slate-800 border-slate-700 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-600 rounded-lg">
                      <Ruler className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-white">Spécifiez la Performance</h3>
                      <p className="text-slate-400">Outils pour Prescripteurs</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        title: 'Fiches Techniques & FDS',
                        desc: 'Spécifications complètes: performance, durabilité, conformité codes du bâtiment',
                        icon: '📋'
                      },
                      {
                        title: 'Clauses CCTP Prêtes',
                        desc: 'Textes de spécification: "Liant 100% PU Aliphatique non jaunissant, résistance gel/dégel"',
                        icon: '📝'
                      },
                      {
                        title: 'Galerie Projets',
                        desc: 'Études de cas détaillées avec photos HD, défis techniques, solutions apportées',
                        icon: '🖼️'
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg">
                        <div className="text-2xl">{item.icon}</div>
                        <div>
                          <h4 className="text-lg text-white mb-1">{item.title}</h4>
                          <p className="text-sm text-slate-300">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <Card className="p-6 bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700">
                  <h4 className="text-xl text-white mb-4">Perméabilité & HQE</h4>
                  <p className="text-blue-100 mb-4">
                    Resistone favorise l'infiltration naturelle, réduit le ruissellement et contribue à la désimperméabilisation 
                    des surfaces. Un atout majeur pour vos projets HQE et la lutte contre l'artificialisation des sols.
                  </p>
                  <Badge className="bg-green-600">Éco-Responsable</Badge>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700">
                  <h4 className="text-xl text-white mb-4">Liberté de Design</h4>
                  <p className="text-purple-100 mb-4">
                    Application sans joints, adaptation aux courbes et formes complexes, intégration de logos et motifs. 
                    Libérez votre créativité sans contraintes de calepinage.
                  </p>
                  <Badge className="bg-purple-600">Sans Limites</Badge>
                </Card>

                <Card className="p-6 bg-slate-800 border-slate-700">
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={() => onNavigate?.('contact')}
                  >
                    <FileText className="mr-2 w-4 h-4" />
                    Demander une Étude de Projet
                  </Button>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Installers Tab */}
          <TabsContent value="installers">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 bg-slate-800 border-slate-700 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-emerald-600 rounded-lg">
                      <Wrench className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-white">Devenez Partenaire Certifié</h3>
                      <p className="text-slate-400">Programme de Certification</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg text-white mb-3">Formation Technique Complète</h4>
                      <ul className="space-y-2">
                        {[
                          'Diagnostic et préparation des supports béton',
                          'Maîtrise du système primaire + silice',
                          'Respect du ratio critique 5% liant/granulats',
                          'Techniques de lissage et finition à la truelle',
                          'Gestion des cas complexes (pentes, courbes)'
                        ].map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-slate-300">
                            <div className="w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs text-white">{index + 1}</span>
                            </div>
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-emerald-900/30 border-2 border-emerald-700 rounded-lg">
                      <h4 className="text-white mb-2">✨ Avantages Exclusifs</h4>
                      <ul className="space-y-1 text-sm text-emerald-100">
                        <li>• Référencement sur la carte des installateurs</li>
                        <li>• Redirection des leads B2C qualifiés</li>
                        <li>• Support technique hotline chantier</li>
                        <li>• Tarifs préférentiels fournisseur</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <Card className="p-6 bg-gradient-to-br from-red-900 to-orange-900 border-red-700">
                  <h4 className="text-xl text-white mb-4">⚠️ Pourquoi la Certification est Critique</h4>
                  <p className="text-red-100 mb-3">
                    95% des problèmes de décollement de granulats proviennent d'erreurs de pose: 
                    mauvaise préparation du support, ratio incorrect, ou utilisation d'une résine bas de gamme.
                  </p>
                  <p className="text-red-100">
                    <strong>Notre réponse: l'excellence.</strong> Nous ne confions notre système qu'à des professionnels formés.
                  </p>
                </Card>

                <Card className="p-6 bg-slate-800 border-slate-700">
                  <h4 className="text-xl text-white mb-4">Différenciez-vous par la Qualité</h4>
                  <p className="text-slate-300 mb-4">
                    Ne vendez plus sur le prix, vendez sur la garantie 10 ans anti-jaunissement. 
                    C'est l'argument de vente le plus puissant du marché.
                  </p>
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Award className="w-5 h-5" />
                    <span className="text-sm">Badge "Installateur Agréé Resistone"</span>
                  </div>
                </Card>

                <Button 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 py-6 text-lg"
                  onClick={() => onNavigate?.('contact')}
                >
                  Demander la Certification
                </Button>
              </motion.div>
            </div>
          </TabsContent>

          {/* Resellers Tab */}
          <TabsContent value="resellers">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 bg-slate-800 border-slate-700 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-purple-600 rounded-lg">
                      <Package className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-white">Devenez Revendeur Officiel</h3>
                      <p className="text-slate-400">Distribution Premium</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg text-white mb-3">L'USP Anti-Jaunissement</h4>
                      <p className="text-slate-300 mb-4">
                        Vendez la tranquillité d'esprit. La garantie 10 ans contre le jaunissement est 
                        l'argument commercial le plus puissant du marché de la moquette de pierre.
                      </p>
                      <div className="p-4 bg-purple-900/30 border-2 border-purple-700 rounded-lg">
                        <p className="text-sm text-purple-100">
                          "Votre concurrent vend une résine qui jaunira. Vous vendez Resistone qui garantit 
                          une beauté stable pendant 10 ans. Le choix est évident."
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg text-white mb-3">Système Complet en Fournisseur Unique</h4>
                      <ul className="space-y-2 text-sm text-slate-300">
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full" />
                          Primaire RESIPRO X-947
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full" />
                          Silice T1
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full" />
                          Liant RESI BIND PU AL 2K
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full" />
                          Granulats RESI PEBBLE (7 couleurs)
                        </li>
                      </ul>
                      <p className="text-xs text-slate-400 mt-3">
                        Un seul fournisseur • Une seule garantie • Zéro complication
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <Card className="p-6 bg-gradient-to-br from-amber-900 to-yellow-900 border-amber-700">
                  <h4 className="text-xl text-white mb-4">Support Marketing & Vente</h4>
                  <div className="space-y-3 text-sm text-amber-100">
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Brochures techniques et commerciales HD</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Échantillons de granulats (7 couleurs)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Panneaux de démonstration pour showroom</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Formation commerciale sur l'argumentaire anti-jaunissement</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-slate-800 border-slate-700">
                  <h4 className="text-xl text-white mb-3">Rentabilité & Marges</h4>
                  <p className="text-slate-300 mb-4">
                    En tant que produit premium avec un USP unique, Resistone se positionne sur la valeur, pas sur le prix. 
                    Marges confortables garanties.
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 bg-slate-700 rounded">
                      <div className="text-2xl text-green-400">35-45%</div>
                      <div className="text-xs text-slate-400">Marge Moyenne</div>
                    </div>
                    <div className="p-3 bg-slate-700 rounded">
                      <div className="text-2xl text-blue-400">2-3x</div>
                      <div className="text-xs text-slate-400">vs. Concurrent</div>
                    </div>
                  </div>
                </Card>

                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700 py-6 text-lg"
                  onClick={() => onNavigate?.('contact')}
                >
                  Devenir Revendeur Officiel
                </Button>
              </motion.div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="inline-block p-8 bg-gradient-to-r from-blue-900 to-purple-900 border-blue-700">
            <h3 className="text-2xl text-white mb-4">Prêt à Rejoindre l'Excellence?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Que vous soyez architecte, installateur ou revendeur, Resistone vous offre les outils, 
              la formation et le support pour réussir dans le marché premium des revêtements extérieurs.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-slate-900 hover:bg-slate-100"
              onClick={() => onNavigate?.('contact')}
            >
              Contactez-Nous Maintenant
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
