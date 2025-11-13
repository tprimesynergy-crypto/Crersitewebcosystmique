import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Download, Share2, Info, CheckCircle2, Package } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/features/figma/ImageWithFallback';

export function CalculatorPage() {
  const [surface, setSurface] = useState('');
  const [systemType, setSystemType] = useState<'pieton' | 'carrossable'>('pieton');
  const [selectedColor, setSelectedColor] = useState('blanc-carrare');
  const [showResults, setShowResults] = useState(false);

  // Technical specifications from documentation
  const specs = {
    pieton: {
      epaisseur: '1.0 - 1.2 cm',
      primaire: 0.25, // kg/m²
      silice: 1.50, // kg/m²
      liant: 1.00, // kg/m²
      granulats: 20, // kg/m²
    },
    carrossable: {
      epaisseur: '2.4 cm',
      primaire: 0.25, // kg/m²
      silice: 1.50, // kg/m²
      liant: 2.00, // kg/m²
      granulats: 40, // kg/m²
    }
  };

  const colors = [
    { 
      id: 'blanc-carrare', 
      name: 'Blanc Carrare', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/Blanc-de-Carrare-scaled.jpg'
    },
    { 
      id: 'jaune-sienne', 
      name: 'Jaune de Sienne', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/jaune-de-sienne-scaled.jpg'
    },
    { 
      id: 'breche-pernice', 
      name: 'Brèche Pernice', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/breche-pernice-scaled.jpg'
    },
    { 
      id: 'rouge-verone', 
      name: 'Rouge de Vérone', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/Rouge-de-verone-scaled.jpg'
    },
    { 
      id: 'gris-original', 
      name: 'Gris Original', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/Gris-original-scaled.jpg'
    },
    { 
      id: 'noir-ebene', 
      name: 'Noir Ébène', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/noir-Ebene-resistone-scaled.jpg'
    },
    { 
      id: 'noir-basalte', 
      name: 'Noir Basalte', 
      image: 'https://packity.ma/wp-content/uploads/2025/11/noir_Plan-de-travail-1-scaled.jpg'
    },
  ];

  const calculateMaterials = () => {
    const surfaceNum = parseFloat(surface);
    if (isNaN(surfaceNum) || surfaceNum <= 0) {
      toast.error('Veuillez entrer une surface valide');
      return;
    }

    const currentSpecs = specs[systemType];
    
    return {
      primaire: (currentSpecs.primaire * surfaceNum).toFixed(2),
      silice: (currentSpecs.silice * surfaceNum).toFixed(2),
      liant: (currentSpecs.liant * surfaceNum).toFixed(2),
      granulats: (currentSpecs.granulats * surfaceNum).toFixed(2),
      epaisseur: currentSpecs.epaisseur
    };
  };

  const handleCalculate = () => {
    if (!surface) {
      toast.error('Veuillez entrer une surface');
      return;
    }
    setShowResults(true);
    toast.success('Calcul effectué! 🎉', {
      description: '+15 points engagement'
    });
  };

  const handleDownload = () => {
    toast.success('Devis PDF téléchargé! 📥');
  };

  const handleShare = () => {
    toast.success('Lien de partage copié! 🔗');
  };

  const results = showResults && surface ? calculateMaterials() : null;
  const surfaceNum = parseFloat(surface) || 0;

  return (
    <>
      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4">
              <Calculator className="w-5 h-5" />
              <span>Calculateur Intelligent</span>
            </div>
            <h1 className="text-white mb-6">Calculez Vos Besoins en Matériaux</h1>
            <p className="text-2xl text-white/90 max-w-3xl mx-auto">
              Obtenez instantanément les quantités précises de primaire, silice, liant et granulats 
              nécessaires pour votre projet Resistone
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Input Form - 2 columns */}
            <div className="lg:col-span-2">
              <Card className="p-8 border-2 border-emerald-200 sticky top-24">
                <h2 className="text-2xl mb-6">Informations du Projet</h2>

                <div className="space-y-6">
                  {/* Surface Input */}
                  <div>
                    <Label htmlFor="surface" className="text-base mb-2 block">
                      Surface à Couvrir (m²)*
                    </Label>
                    <Input
                      id="surface"
                      type="number"
                      min="1"
                      step="0.1"
                      placeholder="Ex: 50"
                      value={surface}
                      onChange={(e) => setSurface(e.target.value)}
                      className="text-lg h-12"
                    />
                    <p className="text-xs text-slate-500 mt-2">
                      Mesurez la longueur × largeur de votre zone
                    </p>
                  </div>

                  {/* System Type */}
                  <div>
                    <Label className="text-base mb-3 block">Type de Système*</Label>
                    <RadioGroup value={systemType} onValueChange={(value: 'pieton' | 'carrossable') => setSystemType(value)}>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3 p-4 rounded-lg border-2 border-slate-200 hover:border-emerald-300 cursor-pointer transition-all">
                          <RadioGroupItem value="pieton" id="pieton" className="mt-1" />
                          <Label htmlFor="pieton" className="flex-1 cursor-pointer">
                            <div className="mb-1">Piéton (1.2 cm)</div>
                            <p className="text-xs text-slate-600">
                              Pour terrasses, contours de piscine, patios
                            </p>
                          </Label>
                        </div>

                        <div className="flex items-start space-x-3 p-4 rounded-lg border-2 border-slate-200 hover:border-emerald-300 cursor-pointer transition-all">
                          <RadioGroupItem value="carrossable" id="carrossable" className="mt-1" />
                          <Label htmlFor="carrossable" className="flex-1 cursor-pointer">
                            <div className="mb-1">Carrossable (2.4 cm)</div>
                            <p className="text-xs text-slate-600">
                              Pour allées, parkings, voitures légères
                            </p>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Color Selection */}
                  <div>
                    <Label className="text-base mb-3 block">Couleur des Granulats</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {colors.map((color) => (
                        <button
                          key={color.id}
                          onClick={() => setSelectedColor(color.id)}
                          className={`group relative h-24 rounded-xl overflow-hidden border-3 transition-all ${
                            selectedColor === color.id
                              ? 'border-emerald-500 ring-4 ring-emerald-200 scale-105 shadow-xl'
                              : 'border-slate-300 hover:border-emerald-400 hover:shadow-lg'
                          }`}
                        >
                          <ImageWithFallback
                            src={color.image}
                            alt={color.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-2 text-white text-center text-sm">
                            {color.name}
                          </div>
                          {selectedColor === color.id && (
                            <div className="absolute top-2 right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Sélection: <strong>{colors.find(c => c.id === selectedColor)?.name}</strong>
                    </p>
                  </div>

                  {/* Calculate Button */}
                  <Button
                    onClick={handleCalculate}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 text-lg"
                    disabled={!surface}
                  >
                    <Calculator className="mr-2 w-5 h-5" />
                    Calculer les Quantités
                  </Button>
                </div>
              </Card>
            </div>

            {/* Results - 3 columns */}
            <div className="lg:col-span-3">
              {!showResults ? (
                <Card className="p-12 text-center border-2 border-dashed border-slate-300">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Calculator className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl mb-3 text-slate-600">Entrez vos informations</h3>
                  <p className="text-slate-500">
                    Remplissez le formulaire à gauche et cliquez sur "Calculer" pour obtenir 
                    vos quantités de matériaux précises
                  </p>
                </Card>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Summary Card */}
                  <Card className="p-8 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h2 className="text-2xl mb-2">Résultats du Calcul</h2>
                        <p className="text-slate-600">
                          Pour {surfaceNum} m² - Système {systemType === 'pieton' ? 'Piéton' : 'Carrossable'}
                        </p>
                      </div>
                      <Badge className="bg-emerald-600">✓ Calculé</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-slate-600 mb-1">Épaisseur</div>
                        <div className="text-2xl text-emerald-600">{results?.epaisseur}</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-slate-600 mb-1">Couleur</div>
                        <div className="text-lg">{colors.find(c => c.id === selectedColor)?.name}</div>
                      </div>
                    </div>
                  </Card>

                  {/* Materials Needed */}
                  <Card className="p-8 border-2 border-slate-200">
                    <h3 className="text-xl mb-6 flex items-center gap-2">
                      <Package className="w-5 h-5 text-emerald-600" />
                      Matériaux Nécessaires
                    </h3>

                    <div className="space-y-4">
                      {[
                        {
                          product: 'RESIPRO X-947',
                          description: 'Primaire d\'imprégnation',
                          quantity: results?.primaire,
                          unit: 'kg',
                          icon: '🧪'
                        },
                        {
                          product: 'Sable de Silice T1',
                          description: 'Griffe mécanique',
                          quantity: results?.silice,
                          unit: 'kg',
                          icon: '⚡'
                        },
                        {
                          product: 'RESI BIND PU AL 2K',
                          description: 'Liant polyuréthane aliphatique',
                          quantity: results?.liant,
                          unit: 'kg',
                          icon: '💎'
                        },
                        {
                          product: `RESI PEBBLE ${colors.find(c => c.id === selectedColor)?.name}`,
                          description: 'Granulats de pierre naturelle 2-4mm',
                          quantity: results?.granulats,
                          unit: 'kg',
                          icon: '🪨'
                        }
                      ].map((material, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                          <div className="text-3xl">{material.icon}</div>
                          <div className="flex-1">
                            <div className="mb-1">{material.product}</div>
                            <div className="text-sm text-slate-600">{material.description}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl text-emerald-600">{material.quantity}</div>
                            <div className="text-sm text-slate-500">{material.unit}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Alert className="mt-6 border-blue-200 bg-blue-50">
                      <Info className="h-4 w-4 text-blue-600" />
                      <AlertDescription className="text-blue-900">
                        <strong>Ratio Critique:</strong> 5% de liant par rapport au poids des granulats. 
                        Ce ratio est déjà calculé et optimisé dans les quantités ci-dessus.
                      </AlertDescription>
                    </Alert>
                  </Card>

                  {/* Devis Personnalisé CTA */}
                  <Card className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                    <h3 className="text-xl mb-4">Devis Personnalisé</h3>
                    <p className="text-slate-300 mb-4">
                      Demandez un devis détaillé et personnalisé basé sur vos besoins spécifiques.
                      Nos experts vous fourniront une estimation précise adaptée à votre projet.
                    </p>
                    <Separator className="my-4 bg-slate-700" />
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Garantie 10 ans anti-jaunissement incluse</span>
                    </div>
                  </Card>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button
onClick={handleDownload}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      <Download className="mr-2 w-4 h-4" />
                      Télécharger la Fiche Technique
                    </Button>
                    <Button
                      onClick={handleShare}
                      variant="outline"
                      className="flex-1"
                    >
                      <Share2 className="mr-2 w-4 h-4" />
                      Partager
                    </Button>
                  </div>

                  {/* Next Steps */}
                  <Card className="p-6 bg-emerald-50 border-2 border-emerald-200">
                    <h3 className="mb-4">Prochaines Étapes</h3>
                    <div className="space-y-3">
                      {[
                        'Contactez-nous pour un devis détaillé et personnalisé',
                        'Un installateur certifié viendra évaluer votre chantier',
                        'Recevez votre devis définitif sous 48h',
                        'Planifiez l\'intervention (2 jours de pose)'
                      ].map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                            {index + 1}
                          </div>
                          <span className="text-slate-700">{step}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Notes */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <Card className="p-8 border-2 border-slate-200">
            <h3 className="text-xl mb-6 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              Notes Techniques
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-600">
              <div>
                <h4 className="mb-2 text-slate-900">Consommations Standards</h4>
                <ul className="space-y-1">
                  <li>• Primaire: Variable selon porosité du support</li>
                  <li>• Silice: Constante 1.5 kg/m²</li>
                  <li>• Ratio liant/granulats: Toujours 5%</li>
                  <li>• Granulats: 20 kg/m² (piéton) ou 40 kg/m² (carrossable)</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-slate-900">Conditions d'Application</h4>
                <ul className="space-y-1">
                  <li>• Support propre, sec et cohésif obligatoire</li>
                  <li>• Température: 10°C à 30°C</li>
                  <li>• Pas de pluie prévue 48h après pose</li>
                  <li>• Durcissement: 24h / Mise en service: 48h</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
