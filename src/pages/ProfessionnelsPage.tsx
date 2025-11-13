import { motion, AnimatePresence } from 'framer-motion';
import { Ruler, Wrench, Package, Building2, Download, FileText, Award, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/features/figma/ImageWithFallback';
import { ProfessionalGallery } from '../components/features/ProfessionalGallery';
import { useEffect, useState } from 'react';
// TODO: Replace with actual hero image path
const proHeroImage = 'https://packity.ma/wp-content/uploads/2025/11/LArchitecte-de-Vos-Sols.png';

interface ProfessionnelsPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function ProfessionnelsPage({ onNavigate }: ProfessionnelsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Handle hash navigation
    const hash = window.location.hash.replace('#', '');
    if (hash === 'architectes') setActiveTab('architects');
    else if (hash === 'installateurs') setActiveTab('installers');
    else if (hash === 'revendeurs') setActiveTab('resellers');
  }, []);

  // Images de fond par cible
  const heroImages = {
    overview: 'https://packity.ma/wp-content/uploads/2025/11/LArchitecte-de-Vos-Sols.png', // Image fournie par le client
    architects: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80', // Architecte dessinant
    developers: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80', // Immeubles modernes
    installers: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80', // Ouvrier sur chantier
    resellers: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80' // Bureau commercial
  };

  // Titres et descriptions par cible
  const heroContent = {
    overview: {
      badge: 'Espace Professionnel',
      title: 'Rejoignez l\'Excellence: L\'Écosystème Resistone',
      description: 'Architectes, installateurs, revendeurs: accédez à nos ressources techniques, formations certifiantes et un système éprouvé qui garantit le succès.'
    },
    architects: {
      badge: 'Architectes & Paysagistes',
      title: 'Spécifiez l\'Excellence Dans Vos Projets',
      description: 'Fiches techniques, CCTP pré-rédigés, support technique expert. Nous facilitons votre processus de prescription et garantissons la satisfaction de vos clients.'
    },
    developers: {
      badge: 'Promoteurs Immobiliers',
      title: 'Différenciez Vos Programmes Résidentiels',
      description: 'Un argument de vente premium qui valorise vos espaces extérieurs. Garantie 10 ans, zéro entretien, ROI démontré sur la valorisation immobilière.'
    },
    installers: {
      badge: 'Installateurs Certifiés',
      title: 'Devenez Expert Resistone',
      description: 'Formation technique complète, certification officielle, support chantier 24/7. Démarquez-vous avec une expertise reconnue et des marges attractives.'
    },
    resellers: {
      badge: 'Revendeurs & Distributeurs',
      title: 'Développez Une Gamme Premium',
      description: 'Tarifs distributeurs compétitifs, outils marketing clés en main, formations produits. Un partenariat gagnant-gagnant pour croître ensemble.'
    }
  };

  const currentContent = heroContent[activeTab as keyof typeof heroContent];
  const currentImage = heroImages[activeTab as keyof typeof heroImages];

  // Galeries photos pour chaque section - Photos professionnelles Resistone
  const architectsGallery = [
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-naturel-paysager.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-esplanade-commerciale-grand-trafic-beige.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-escalier-moderne-led-gris-noir.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-campagne-naturelle.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-gris-decor-rose-des-vents.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/Surface-uniforme-drainante-securisee-et-elegante.png',
    'https://packity.ma/wp-content/uploads/2025/11/Contour-de-Piscine-Luxe.png',
    'https://packity.ma/wp-content/uploads/2025/11/Espace-spa-en-Noir-Basalte.png',
    'https://packity.ma/wp-content/uploads/2025/11/resine-moquette-de-pierre-resistone.png',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-allee-pietonne-gris-clair-bordure-noire.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-moderne-gris-fonce-clair.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-allee-carrossable-noir-contrastant.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-motif-animalier.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-detail-finition-bicolore-terracotta-beige.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-motif-croix-occitane-terracotta.jpg-scaled.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-esplanade-commerciale-grand-trafic-beige.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-moderne-gris-clair-bassin.jpg-scaled.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-famille-motif-fleur.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-gris-decor-rose-des-vents.jpg.jpeg'
  ];

  const installersGallery = [
    'https://packity.ma/wp-content/uploads/2025/11/resistone-application-technique-margelle-piscine.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/rs2.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-residence-motif-carre-noir.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-cour-residence-palmier-motif-carre.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-motif-geometrique-3d-noir-blanc.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-contour-piscine-terrasse-gris-anthracite.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-design-blanche-bordure-noire.jpg-scaled.jpeg'
  ];

  const resellersGallery = [
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-claire-jardin-fleuri.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/Allee-Carrossable.png',
    'https://packity.ma/wp-content/uploads/2025/11/Jardin-Zen-Mediterraneen.png',
    'https://packity.ma/wp-content/uploads/2025/11/Esplanade-Commerciale.png',
    'https://packity.ma/wp-content/uploads/2025/11/Terrasse-Contemporaine.png',
    'https://packity.ma/wp-content/uploads/2025/11/Parking-Ecologique.png',
    'https://packity.ma/wp-content/uploads/2025/11/Alle-pietone-resistone.jpg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-allee-pietonne-gris-clair-bordure-noire.jpg.jpeg'
  ];

  return (
    <>
      {/* Hero Section with Dynamic Background */}
      <section className="relative h-[60vh] overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={currentImage}
              alt={currentContent.badge}
              className="w-full h-full object-cover opacity-30"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-emerald-600">{currentContent.badge}</Badge>
              <h1 className="text-white mb-6 max-w-4xl">
                {currentContent.title}
              </h1>
              <p className="text-2xl text-white/90 mb-8 max-w-3xl leading-relaxed">
                {currentContent.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mt-12">
                {[
                  { label: 'Formations', value: 'Certifiantes' },
                  { label: 'Support', value: '24/7' },
                  { label: 'Garantie', value: '10 ans' }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl text-white mb-1">{item.value}</div>
                    <div className="text-sm text-white/70">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="py-3 sm:py-4 md:py-6 lg:py-8 px-3 sm:px-4 md:px-6 bg-white border-b border-slate-200 sticky top-[56px] sm:top-[64px] md:top-[73px] z-40">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full flex md:grid md:grid-cols-3 lg:grid-cols-5 gap-1.5 sm:gap-2 overflow-x-auto md:overflow-x-visible scrollbar-hide p-1">
              <TabsTrigger value="overview" className="flex-shrink-0 px-3 sm:px-4 md:px-6 text-xs sm:text-sm whitespace-nowrap">
                Vue d'Ensemble
              </TabsTrigger>
              <TabsTrigger value="architects" className="flex-shrink-0 px-3 sm:px-4 md:px-6 text-xs sm:text-sm whitespace-nowrap">
                Architectes
              </TabsTrigger>
              <TabsTrigger value="developers" className="flex-shrink-0 px-3 sm:px-4 md:px-6 text-xs sm:text-sm whitespace-nowrap">
                Promoteurs
              </TabsTrigger>
              <TabsTrigger value="installers" className="flex-shrink-0 px-3 sm:px-4 md:px-6 text-xs sm:text-sm whitespace-nowrap">
                Installateurs
              </TabsTrigger>
              <TabsTrigger value="resellers" className="flex-shrink-0 px-3 sm:px-4 md:px-6 text-xs sm:text-sm whitespace-nowrap">
                Revendeurs
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Overview */}
        {activeTab === 'overview' && (
          <section className="py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Un Écosystème Complet Pour Votre Réussite</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Resistone n'est pas qu'un produit, c'est un partenariat stratégique 
                qui vous équipe pour dominer le marché premium des revêtements extérieurs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {[
                {
                  icon: Ruler,
                  title: 'Architectes & Paysagistes',
                  desc: 'Fiches techniques, clauses CCTP, support projet, ressources complètes',
                  color: 'blue',
                  action: () => setActiveTab('architects')
                },
                {
                  icon: Building2,
                  title: 'Promoteurs Immobiliers',
                  desc: 'Valorisez vos programmes, argument de vente premium, ROI optimisé',
                  color: 'purple',
                  action: () => setActiveTab('developers')
                },
                {
                  icon: Wrench,
                  title: 'Installateurs Certifiés',
                  desc: 'Formation technique complète, certification, apport d\'affaires, hotline chantier',
                  color: 'emerald',
                  action: () => setActiveTab('installers')
                },
                {
                  icon: Package,
                  title: 'Revendeurs & Distributeurs',
                  desc: 'USP anti-jaunissement, système complet, support marketing, marges confortables',
                  color: 'amber',
                  action: () => setActiveTab('resellers')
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
                    <Card className="p-8 h-full hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-blue-300" onClick={item.action}>
                      <div className={
                        item.color === 'blue' ? 'inline-flex p-4 bg-blue-100 rounded-xl mb-6' :
                        item.color === 'purple' ? 'inline-flex p-4 bg-purple-100 rounded-xl mb-6' :
                        item.color === 'emerald' ? 'inline-flex p-4 bg-emerald-100 rounded-xl mb-6' :
                        'inline-flex p-4 bg-amber-100 rounded-xl mb-6'
                      }>
                        <Icon className={
                          item.color === 'blue' ? 'w-10 h-10 text-blue-600' :
                          item.color === 'purple' ? 'w-10 h-10 text-purple-600' :
                          item.color === 'emerald' ? 'w-10 h-10 text-emerald-600' :
                          'w-10 h-10 text-amber-600'
                        } />
                      </div>
                      <h3 className="text-2xl mb-4">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed mb-6">{item.desc}</p>
                      <Button className={
                        item.color === 'blue' ? 'w-full bg-blue-600 hover:bg-blue-700' :
                        item.color === 'purple' ? 'w-full bg-purple-600 hover:bg-purple-700' :
                        item.color === 'emerald' ? 'w-full bg-emerald-600 hover:bg-emerald-700' :
                        'w-full bg-amber-600 hover:bg-amber-700'
                      }>
                        En Savoir Plus
                      </Button>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Why Partner with Resistone */}
            <Card className="p-12 bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-blue-200">
              <h3 className="text-3xl mb-8 text-center">Pourquoi Devenir Partenaire Resistone?</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'USP Unique sur le Marché',
                    desc: 'Garantie 10 ans anti-jaunissement que personne d\'autre ne peut offrir. La technologie 100% aliphatique qui fait la différence.'
                  },
                  {
                    title: 'Formation & Certification',
                    desc: 'Programme complet pour maîtriser le système. Certification reconnue qui vous différencie de la concurrence.'
                  },
                  {
                    title: 'Support Technique Expert',
                    desc: 'Hotline chantier, diagnostic à distance, accompagnement sur vos projets stratégiques. Vous n\'êtes jamais seul.'
                  },
                  {
                    title: 'Marketing & Génération de Leads',
                    desc: 'Outils marketing professionnels, référencement web, redirection des demandes B2C qualifiées vers nos partenaires.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg mb-2">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        )}

        {/* Architects Section */}
        {activeTab === 'architects' && (
          <section className="py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-center mb-16">
                <h2 className="mb-6">Libérez Votre Créativité: La Moquette de Pierre Monolithique Haute Performance</h2>
                <p className="text-xl text-slate-600 leading-relaxed max-w-4xl mx-auto">
                  <strong>Architectes, paysagistes, designers:</strong> ne laissez plus les contraintes techniques brider votre vision des espaces extérieurs. 
                  RESISTONE vous offre la liberté de concevoir des surfaces continues, sans joints disgracieux, capables d'épouser toutes les géométries architecturales. 
                  Alliez l'esthétique naturelle de la pierre à la puissance de l'ingénierie polymère.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <Badge className="mb-4 bg-blue-600">Pour Prescripteurs</Badge>
                  <h3 className="text-3xl mb-6">Pourquoi Prescrire RESISTONE Dans Vos Projets?</h3>

                  <div className="space-y-6">
                    {[
                      {
                        title: 'Continuité Visuelle & Flexibilité',
                        desc: 'Créez des espaces fluides qui s\'affranchissent des formats standards. Qu\'il s\'agisse de courbes organiques, de rampes ou de grandes esplanades, RESISTONE s\'adapte sans interruption.'
                      },
                      {
                        title: 'Maîtrise de l\'Eau (SUDS Compliant)',
                        desc: 'Intégrez la gestion durable des eaux pluviales directement dans vos designs. Grâce à sa structure ouverte et sa granulométrie fine, RESISTONE est naturellement drainant, éliminant les flaques et réduisant le ruissellement urbain.'
                      },
                      {
                        title: 'Pérennité Esthétique (Technologie Aliphatique)',
                        desc: 'Contrairement aux solutions époxy standards qui jaunissent, notre liant RESI BIND PU AL 2K est une résine polyuréthane 100% aliphatique. Elle garantit une stabilité absolue des couleurs face aux UV, assurant que votre œuvre conserve son aspect originel année après année.'
                      },
                      {
                        title: 'Personnalisation Infinie',
                        desc: 'Jouez avec les teintes naturelles (Noir Ébène, Blanc de Carrare, Rouge de Vérone...) pour créer des motifs uniques, délimiter des zones ou intégrer signalétique et logos directement dans le sol.'
                      }
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex items-start gap-3 mb-2">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                          <h4 className="text-lg text-slate-900">{item.title}</h4>
                        </div>
                        <p className="text-slate-600 ml-8">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <ImageWithFallback
                    src="https://packity.ma/wp-content/uploads/2025/11/berez-Votre-Creativite-La-Moquette-de-Pierre-Monolithique-Haute-Performance.png"
                    alt="Architecte travaillant sur plans"
                    className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              </div>

              {/* Photo Gallery - Architectes */}
              <ProfessionalGallery 
                images={architectsGallery}
                title="Nos Réalisations & Projets d'Architecture"
              />

              {/* Resources Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {[
                  { icon: FileText, title: 'Fiches Techniques', desc: 'FT & FDS complètes' },
                  { icon: Building2, title: 'Études de Cas', desc: 'Projets détaillés avec photos' },
                  { icon: Award, title: 'Clauses CCTP', desc: 'Textes de spécification prêts' }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Card key={index} className="p-6 text-center hover:shadow-lg transition-all">
                      <div className="inline-flex p-3 bg-blue-100 rounded-lg mb-4">
                        <Icon className="w-8 h-8 text-blue-600" />
                      </div>
                      <h4 className="mb-2">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </Card>
                  );
                })}
              </div>

              {/* CCTP Block */}
              <Card className="p-8 bg-gradient-to-r from-slate-900 to-slate-800 text-white mb-8">
                <h3 className="text-2xl mb-4 text-white">📋 Bloc Technique pour CCTP</h3>
                <div className="p-6 bg-white/10 rounded-lg border border-white/20 backdrop-blur-sm">
                  <p className="text-white/90 leading-relaxed italic">
                    "Revêtement de sol extérieur drainant type 'Moquette de Pierre' RESISTONE, composé de granulats 
                    de pierre naturelle lavés et séchés (2-4mm) liés par une résine polyuréthane aliphatique 
                    non-jaunissante (RESI BIND PU AL 2K). Épaisseur de 1,2 cm (piéton) à 2,4 cm (carrossable). 
                    Résistance aux cycles gel/dégel et environnements salins."
                  </p>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
                <h3 className="text-2xl mb-4">Perméabilité & HQE</h3>
                <p className="text-slate-700 mb-6 leading-relaxed">
                  Dans un contexte de "zéro artificialisation nette", Resistone favorise l'infiltration 
                  naturelle, réduit le ruissellement et contribue à la recharge des nappes phréatiques. 
                  Un atout majeur pour vos projets HQE et la désimperméabilisation des surfaces.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => onNavigate('contact')}>
                    Demander une Étude de Projet
                  </Button>
                </div>
              </Card>
            </motion.div>
          </section>
        )}

        {/* Developers/Promoteurs Section */}
        {activeTab === 'developers' && (
          <section className="py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-purple-600">Pour Promoteurs Immobiliers</Badge>
                <h2 className="mb-6">Valorisez Vos Programmes Immobiliers avec des Extérieurs Premium</h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                  Dans un marché concurrentiel, la première impression est décisive. RESISTONE transforme les parties 
                  communes extérieures (allées, tours de piscine, parkings) en véritables <strong>arguments de vente</strong>. 
                  Offrez à vos futurs acquéreurs le standing d'une finition pierre naturelle avec la durabilité d'un sol industriel.
                </p>
              </div>

              {/* Business Advantages */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
                  <h3 className="text-2xl mb-6">💎 Vos Avantages Business</h3>
                  <div className="space-y-6">
                    {[
                      {
                        title: 'Augmentation de la Valeur Perçue',
                        desc: 'Le rendu "pierre naturelle" sans joints confère immédiatement un cachet haut de gamme supérieur au béton désactivé ou au carrelage classique, justifiant un meilleur positionnement prix de vos biens.'
                      },
                      {
                        title: 'Polyvalence Totale sur un Même Chantier',
                        desc: 'Un seul système pour traiter toutes vos surfaces extérieures. Du chemin piétonnier (épaisseur 1,2 cm) jusqu\'aux parkings visiteurs carrossables (épaisseur 2,4 cm), simplifiez la gestion de vos lots "revêtements de sol".'
                      },
                      {
                        title: 'Argument "Vivre Mieux" pour les Résidents',
                        desc: '<strong>Sécurité:</strong> Sol naturellement antidérapant, même mouillé, idéal pour sécuriser les abords de piscines collectives.<br><strong>Confort:</strong> Une surface drainante qui reste sèche, sans flaques d\'eau après la pluie.'
                      },
                      {
                        title: 'Zéro Sinistre & Faible Maintenance',
                        desc: 'Conçu pour résister aux pires conditions (gel, sel de déneigement, UV), RESISTONE ne nécessite quasiment aucun entretien, un argument de poids pour les futurs syndics de copropriété.'
                      }
                    ].map((item, index) => (
                      <div key={index} className="pb-4 border-b border-purple-200 last:border-0">
                        <h4 className="mb-2">{item.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: item.desc }} />
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="space-y-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                    alt="Résidence moderne avec RESISTONE"
                    className="w-full h-[300px] object-cover rounded-2xl shadow-xl"
                  />
                  
                  <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                    <h4 className="text-xl mb-4">📊 ROI & Différenciation</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                        <span>Survaleur bien</span>
                        <span className="text-xl text-green-400">+3-5%</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                        <span>Vitesse de vente</span>
                        <span className="text-xl text-blue-400">+30%</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                        <span>Satisfaction acquéreurs</span>
                        <span className="text-xl text-purple-400">98%</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-amber-50 border-2 border-amber-200">
                    <h4 className="text-lg mb-3">✨ Argument Marketing Clé</h4>
                    <p className="text-slate-700 text-sm italic leading-relaxed">
                      "Imaginez votre brochure: 'Finitions extérieures en moquette de pierre RESISTONE, 
                      avec garantie anti-jaunissement 10 ans.' Vos concurrents vendent du béton désactivé basique. 
                      Vous vendez l'excellence et le raffinement."
                    </p>
                  </Card>
                </div>
              </div>

              {/* Use Cases */}
              <Card className="p-8 bg-white border-2 border-slate-200">
                <h3 className="text-2xl mb-6">🏘️ Applications Idéales en Promotion</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: '🏊',
                      title: 'Contours de Piscines',
                      desc: 'Zones communes résidentielles. Sécurité maximale + esthétique premium.'
                    },
                    {
                      icon: '🚗',
                      title: 'Allées & Parkings Visiteurs',
                      desc: 'Système carrossable qui garde son élégance. Pas de béton triste.'
                    },
                    {
                      icon: '🌳',
                      title: 'Chemins Piétonniers & Placettes',
                      desc: 'Créez des espaces conviviaux qui valorisent l\'ensemble du programme.'
                    }
                  ].map((item, index) => (
                    <div key={index} className="text-center p-6 bg-slate-50 rounded-xl hover:shadow-lg transition-all">
                      <div className="text-4xl mb-3">{item.icon}</div>
                      <h4 className="mb-2">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Photo Gallery - Promoteurs */}
              <ProfessionalGallery 
                images={resellersGallery}
                title="Nos Réalisations Premium pour Promoteurs Immobiliers"
              />

              <div className="text-center mt-12">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 px-12" onClick={() => onNavigate('contact')}>
                  Demander un Devis pour Mon Programme
                </Button>
                <p className="text-sm text-slate-500 mt-4">
                  Étude personnalisée • Échantillons disponibles • Support projet dédié
                </p>
              </div>
            </motion.div>
          </section>
        )}

        {/* Installers Section */}
        {activeTab === 'installers' && (
          <section className="py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-emerald-600">Guide de Pose & Secrets de Pro</Badge>
                <h2 className="mb-6">Guide de Pose pour une Finition Parfaite</h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  La réussite d'un chantier RESISTONE dépend à 50% de la qualité du produit et à 50% de votre savoir-faire. 
                  Voici les points critiques pour garantir une installation durable et sans litiges, basés sur nos recommandations techniques.
                </p>
              </div>

              {/* Les 4 Commandements */}
              <Card className="p-8 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200 mb-12">
                <h3 className="text-2xl mb-8 text-center">🛠️ Les 4 Commandements d'une Pose Réussie</h3>
                
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    {
                      num: '1',
                      title: 'La Préparation est Reine (Zéro Compromis)',
                      points: [
                        'Le support (généralement une dalle béton) doit être sain, sec, cohésif et totalement exempt de graisse.',
                        '<strong>Le conseil Pro:</strong> Ne négligez jamais le primaire. Appliquez le RESIPRO X-947 (ou X-247) à 0,25 kg/m² et saupoudrez-le immédiatement de sable de silice T1 à refus.',
                        'C\'est cette "couche d\'accroche" rugueuse qui empêchera le revêtement de se décoller dans 5 ans.'
                      ]
                    },
                    {
                      num: '2',
                      title: 'Le Mélange de Précision',
                      points: [
                        'Respectez scrupuleusement le ratio: <strong>5% de liant RESI BIND PU AL 2K</strong> par rapport au poids des granulats.',
                        '<strong>⚠️ Attention:</strong> Un sous-dosage fragilisera le sol (risque d\'égrenage). Un surdosage bouchera la porosité et fera perdre le côté drainant.',
                        'Utilisez une balance électronique sur chantier.'
                      ]
                    },
                    {
                      num: '3',
                      title: 'L\'Art du Talochage',
                      points: [
                        'Le compactage est crucial. Vous devez "serrer" le grain pour assurer la cohésion sans laisser de vides.',
                        '<strong>Erreur Fatale à Éviter:</strong> Pour faire glisser votre lisseuse, utilisez UNIQUEMENT un solvant spécifique pour polyuréthane.',
                        '<strong>N\'utilisez JAMAIS</strong> d\'eau ou d\'alcool pour nettoyer vos outils pendant la pose. L\'alcool ou l\'humidité provoquent une réaction chimique avec la résine PU (moussage/blanchiment) qui ruinera l\'esthétique finale.'
                      ]
                    },
                    {
                      num: '4',
                      title: 'Gérer les Conditions Climatiques',
                      points: [
                        'Assurez-vous que le support béton est bien sec. Sur une chape neuve, respectez le temps de séchage réglementaire (généralement 28 jours) avant d\'intervenir.',
                        'Respectez le délai de recouvrement du primaire (4 à 6 heures minimum) avant de poser la couche de RESISTONE.',
                        'Température de pose: entre 10°C et 30°C. Pas de pluie prévue 48h après application.'
                      ]
                    }
                  ].map((item, index) => (
                    <div key={index} className="p-6 bg-white rounded-xl shadow-sm">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                          {item.num}
                        </div>
                        <h4 className="text-lg pt-2">{item.title}</h4>
                      </div>
                      <ul className="space-y-2 ml-16">
                        {item.points.map((point, idx) => (
                          <li key={idx} className="text-slate-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: `• ${point}` }} />
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Photo Gallery - Installateurs */}
              <ProfessionalGallery 
                images={installersGallery}
                title="Nos Installateurs Certifiés en Action"
              />

              <div className="text-center mb-16">
                <Badge className="mb-4 bg-emerald-600">Programme de Certification</Badge>
                <h2 className="mb-6">Rejoignez l'Élite: Devenez Installateur Certifié</h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  Le marché souffre d'applications de mauvaise qualité. Notre réponse: l'excellence. 
                  Nous ne vendons pas des seaux, nous bâtissons un réseau de partenaires formés.
                </p>
              </div>

              {/* Formation Program */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="p-8 bg-emerald-50 border-2 border-emerald-200">
                  <h3 className="text-2xl mb-6">Formation Technique Complète</h3>
                  <div className="space-y-4">
                    {[
                      'Diagnostic et préparation des supports béton',
                      'Maîtrise du système primaire + silice',
                      'Respect du ratio critique 5% liant/granulats',
                      'Techniques de lissage à la truelle',
                      'Gestion des cas complexes (pentes, courbes)'
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-7 h-7 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                          {index + 1}
                        </div>
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-emerald-900 to-emerald-800 text-white">
                  <h3 className="text-2xl mb-6">Avantages Exclusifs</h3>
                  <div className="space-y-4">
                    {[
                      'Référencement sur la carte des installateurs',
                      'Redirection des leads B2C qualifiés',
                      'Support technique hotline chantier',
                      'Tarifs préférentiels fournisseur',
                      'Badge "Installateur Agréé Resistone"'
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-emerald-300 flex-shrink-0 mt-0.5" />
                        <span className="text-emerald-50">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Why Certification is Critical */}
              <Card className="p-8 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 mb-12">
                <h3 className="text-2xl mb-4 text-red-900">⚠️ Pourquoi la Certification est Critique</h3>
                <p className="text-red-800 mb-4 leading-relaxed">
                  95% des problèmes de décollement de granulats proviennent d'erreurs de pose: 
                  mauvaise préparation du support, ratio incorrect, ou utilisation d'une résine bas de gamme.
                </p>
                <p className="text-red-900">
                  <strong>Notre réponse: l'excellence.</strong> Nous ne confions notre système qu'à des 
                  professionnels formés qui maîtrisent chaque étape critique.
                </p>
              </Card>

              <div className="text-center">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 px-12" onClick={() => onNavigate('contact')}>
                  Demander la Certification Resistone
                </Button>
                <p className="text-sm text-slate-500 mt-4">
                  Formation en présentiel • Certification reconnue • Support continu
                </p>
              </div>
            </motion.div>
          </section>
        )}

        {/* Resellers Section */}
        {activeTab === 'resellers' && (
          <section className="py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-amber-600">Pour Négoce Matériaux</Badge>
                <h2 className="mb-6">Devenez Distributeur RESISTONE: Le Marché en Pleine Expansion</h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  Le marché de l'aménagement extérieur est en plein boom. Proposez à vos clients artisans et paysagistes 
                  <strong> LE produit tendance</strong> qui combine facilité de vente et marges attractives. 
                  RESISTONE n'est pas juste un produit, c'est un système complet issu de <strong>15 ans d'expertise industrielle RESIPRO</strong>.
                </p>
              </div>

              <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 mb-12">
                <h3 className="text-2xl mb-6">🎯 Pourquoi Référencer RESISTONE?</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    {
                      title: 'Un Système Complet "Tout-en-Un"',
                      desc: 'Ne vendez pas des composants disparates. RESISTONE offre une solution packagée facile à stocker et à vendre: Primaire (X-947/X-247) + Liant (PU AL 2K) + Agrégats (RESI PEBBLE).'
                    },
                    {
                      title: 'Qualité Industrielle Garantie',
                      desc: 'Rassurez vos clients pros avec des produits issus du monde exigeant des sols industriels. Notre résine aliphatique garantit zéro retour chantier pour cause de jaunissement.'
                    },
                    {
                      title: 'Support Commercial Complet',
                      desc: 'Nous vous fournissons les outils pour vendre (échantillons, brochures techniques, nuanciers avec des teintes attractives comme le Gris Original ou le Brèche Pernice).'
                    },
                    {
                      title: 'Formation de Vos Équipes',
                      desc: 'Vos conseillers sauront expliquer la différence entre résine aliphatique et aromatique. Un argument technique qui fait vendre.'
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="mb-2">{item.title}</h4>
                        <p className="text-slate-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>



              {/* USP Section */}
              <Card className="p-12 bg-gradient-to-br from-purple-900 to-purple-800 text-white mb-12">
                <h3 className="text-3xl mb-6">L'USP Anti-Jaunissement: Votre Meilleur Argument</h3>
                <p className="text-purple-100 text-xl mb-8 leading-relaxed">
                  Vendez la tranquillité d'esprit. La garantie 10 ans contre le jaunissement est 
                  l'argument commercial le plus puissant du marché de la moquette de pierre.
                </p>
                <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                  <p className="text-lg italic text-purple-50">
                    "Votre concurrent vend une résine qui jaunira dans 2 ans. Vous vendez Resistone 
                    qui garantit une beauté stable pendant 10 ans. Le choix est évident pour le client."
                  </p>
                </div>
              </Card>

              {/* System Complete */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="p-8">
                  <h3 className="text-2xl mb-6">Système Complet en Fournisseur Unique</h3>
                  <p className="text-slate-600 mb-6">
                    Simplifiez votre logistique. Un seul fournisseur, un seul système, une seule garantie.
                  </p>
                  <div className="space-y-3">
                    {[
                      'Primaire RESIPRO X-947',
                      'Silice T1',
                      'Liant RESI BIND PU AL 2K',
                      'Granulats RESI PEBBLE (7 couleurs)'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <Package className="w-5 h-5 text-purple-600 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50">
                  <h3 className="text-2xl mb-6">Support Marketing & Vente</h3>
                  <div className="space-y-3">
                    {[
                      'Brochures techniques et commerciales HD',
                      'Échantillons de granulats (7 couleurs)',
                      'Panneaux de démonstration showroom',
                      'Formation sur l\'argumentaire anti-jaunissement'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Profitability */}
              <Card className="p-8 bg-slate-900 text-white">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="md:col-span-2">
                    <h3 className="text-2xl mb-4">Rentabilité & Marges Confortables</h3>
                    <p className="text-slate-300 leading-relaxed">
                      En tant que produit premium avec un USP unique, Resistone se positionne sur 
                      la valeur, pas sur le prix. Marges confortables garanties pour votre business.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-white/10 rounded-lg">
                      <div className="text-3xl text-green-400 mb-1">35-45%</div>
                      <div className="text-sm text-slate-400">Marge Moyenne</div>
                    </div>
                    <div className="text-center p-4 bg-white/10 rounded-lg">
                      <div className="text-3xl text-blue-400 mb-1">2-3x</div>
                      <div className="text-sm text-slate-400">vs. Concurrent</div>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="text-center mt-12">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 px-12" onClick={() => onNavigate('contact')}>
                  Devenir Revendeur Officiel Resistone
                </Button>
              </div>
            </motion.div>
          </section>
        )}
      </div>
    </>
  );
}
