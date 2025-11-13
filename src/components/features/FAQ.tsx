import { motion } from 'framer-motion';
import { HelpCircle, Check } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

const faqData = [
  {
    category: 'Technique',
    questions: [
      {
        q: 'Est-ce que la résine Resistone jaunit au soleil?',
        a: 'Non, absolument pas. C\'est notre engagement principal et notre plus grande différence technologique. Resistone utilise exclusivement le liant RESI BIND PU AL 2K, une résine 100% polyuréthane aliphatique. Cette structure moléculaire la rend totalement insensible aux UV. Contrairement aux résines époxy ou PU aromatiques qui jaunissent inévitablement, votre sol en Blanc de Carrare restera blanc. Garantie 10 ans.'
      },
      {
        q: 'Comment nettoyer ma terrasse Resistone?',
        a: 'L\'entretien est ultra simple. Un lavage 1-2 fois par an à l\'eau avec un jet basse pression ou une brosse douce et du savon neutre (type savon noir) suffit. Pour les taches grasses (barbecue, crème solaire), agissez rapidement avec une brosse et de l\'eau savonneuse. Il existe aussi des dégraissants spécifiques pour résine. N\'utilisez jamais de solvants agressifs ou d\'acides.'
      },
      {
        q: 'Des granulats peuvent-ils se détacher?',
        a: 'Non, si la pose est réalisée dans les règles de l\'art. Les problèmes de décollement sont presque toujours dus à des erreurs d\'application: mauvaise préparation du support, non-respect du ratio 5% liant/granulats, ou utilisation d\'une résine de mauvaise qualité. C\'est précisément pour garantir une pose parfaite que nous avons créé le Programme de Certification Resistone. Seuls nos installateurs certifiés peuvent garantir ce résultat.'
      },
      {
        q: 'Quelle est la durée de vie d\'un sol Resistone?',
        a: 'La durée de vie est très longue, dépassant facilement 15-20 ans avec un entretien minimal. La pierre naturelle (marbre) ne s\'use pas. La résine polyuréthane aliphatique conserve sa solidité structurelle et sa souplesse pendant des décennies. Un nettoyage périodique est la clé. Pour raviver l\'éclat après plusieurs années, l\'application optionnelle d\'un vernis topcoat tous les 5-7 ans peut être envisagée.'
      }
    ]
  },
  {
    category: 'Application',
    questions: [
      {
        q: 'Resistone est-il vraiment 100% drainant?',
        a: 'Oui, 100% drainant. Grâce aux vides interstitiels préservés entre les galets, l\'eau traverse le revêtement instantanément. Elle s\'écoule ensuite naturellement selon la pente de votre dalle en béton. Si votre support est lui-même drainant (béton drainant ou fond de forme adapté), l\'eau s\'infiltre directement dans le sol. Résultat: votre terrasse est sèche et praticable quelques minutes seulement après une averse.'
      },
      {
        q: 'Peut-on appliquer Resistone sur un carrelage existant?',
        a: 'Oui, c\'est possible et c\'est même une application fréquente pour la rénovation! Le carrelage existant doit être stable, propre et adhérent. Nous réalisons un ponçage mécanique pour créer la rugosité nécessaire, puis nous appliquons le système complet (primaire, silice, moquette). Cela évite la démolition coûteuse et les gravats.'
      },
      {
        q: 'Combien de temps dure l\'installation?',
        a: 'L\'installation complète se déroule sur 2 jours. Jour 1: préparation du support, application du primaire et de la silice (séchage 4-6h). Jour 2: mélange et application de la moquette de pierre, lissage. Durcissement 24h. Mise en service complète après 48h. Un chantier moyen (30-50m²) est donc finalisé en un weekend.'
      },
      {
        q: 'Resistone résiste-t-il au gel et au sel?',
        a: 'Absolument. C\'est l\'un de ses points forts majeurs. Parce que l\'eau ne stagne JAMAIS dans le revêtement (structure drainante), elle ne peut pas geler, se dilater et fracturer le sol de l\'intérieur. Resistone est testé pour les environnements salins (bord de mer) et les cycles gel/dégel répétés. Il résiste aussi aux sels de déverglaçage.'
      }
    ]
  },
  {
    category: 'Commercial',
    questions: [
      {
        q: 'Quel est le prix au m² d\'un sol Resistone?',
        a: 'Le prix varie selon la complexité du projet, l\'état du support, l\'épaisseur (piéton 1.2cm ou carrossable 2.4cm) et votre localisation géographique. En ordre de grandeur, comptez 60-90€/m² TTC pose comprise pour un système piéton standard. Un système carrossable est plus élevé. Demandez un devis gratuit pour un chiffrage précis adapté à votre projet.'
      },
      {
        q: 'Y a-t-il une garantie?',
        a: 'Oui. Une installation par un installateur agréé Resistone vous donne accès à notre garantie décennale anti-jaunissement (10 ans). C\'est unique sur le marché. Nous garantissons que la résine ne jaunira pas et que la couleur des granulats restera stable. La garantie couvre aussi la tenue structurelle du revêtement (pas de décollement de granulats).'
      },
      {
        q: 'Puis-je installer Resistone moi-même?',
        a: 'Nous le déconseillons fortement. L\'application d\'une moquette de pierre est technique: diagnostic du support, respect du ratio critique 5%, maîtrise du lissage. Une erreur peut compromettre le résultat et vous faire perdre votre investissement. De plus, seule une pose par un installateur certifié donne accès à la garantie 10 ans. Faites confiance à nos professionnels formés.'
      },
      {
        q: 'Où trouver un installateur agréé Resistone?',
        a: 'Utilisez notre carte interactive des installateurs agréés (disponible sur le site). Entrez votre code postal et nous vous mettons en relation avec les professionnels certifiés de votre région. Vous pouvez aussi remplir notre formulaire de demande de devis, et nous vous redirigeons vers le bon partenaire.'
      }
    ]
  }
];

export function FAQ() {
  return (
    <section className="faq-section py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-5 h-5 text-blue-700" />
            <span className="text-blue-900">Questions Fréquentes</span>
          </div>
          
          <h2 className="mb-4">Toutes Vos Questions, Nos Réponses</h2>
          <p className="text-xl text-slate-600">
            Les réponses claires et détaillées aux questions que se posent tous nos futurs clients
          </p>
        </motion.div>

        {faqData.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
            className="mb-12"
          >
            <Badge className="mb-4 bg-slate-800">{category.category}</Badge>
            
            <Card className="border-2 border-slate-200 overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, qIndex) => (
                  <AccordionItem key={qIndex} value={`item-${catIndex}-${qIndex}`} className="border-b border-slate-200 last:border-0">
                    <AccordionTrigger className="px-6 py-4 hover:bg-slate-50 text-left">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-xs text-blue-600">Q</span>
                        </div>
                        <span className="text-lg">{item.q}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="flex items-start gap-3 ml-9">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-4 h-4 text-green-600" />
                        </div>
                        <p className="text-slate-700 leading-relaxed">{item.a}</p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </motion.div>
        ))}

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
            <h3 className="text-2xl mb-4">Vous avez d'autres questions?</h3>
            <p className="text-slate-600 mb-6">
              Notre équipe d'experts est à votre disposition pour répondre à toutes vos interrogations techniques ou commerciales.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:contact@resistone.ma"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Nous Contacter par Email
              </a>
              <a
                href="tel:+212522000000"
                className="inline-flex items-center px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Appeler un Expert
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
