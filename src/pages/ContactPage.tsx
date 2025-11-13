import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, MessageSquare, Calendar, User, Sparkles } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

interface ContactPageProps {
  onNavigate?: (page: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    contactType: '',
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '',
    surface: '',
    postalCode: '',
    timeline: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message envoyé avec succès! 🎉', {
      description: 'Notre équipe vous contactera sous 24h maximum. +50 points engagement!'
    });
    // Reset form
    setFormData({
      contactType: '',
      name: '',
      company: '',
      email: '',
      phone: '',
      projectType: '',
      surface: '',
      postalCode: '',
      timeline: '',
      message: ''
    });
  };

  // Galerie de réalisations
  const realisationsGallery = [
    'https://packity.ma/wp-content/uploads/2025/11/resistone-allee-carrossable-noir-gris-bicolore-courbe.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-grande-allee-accueil-logo-marque.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resist1-1-scaled.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-gros-plan-texture-piscine-gris-fonce-arrondi.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-gros-plan-bordure-piscine-bicolore-fonce-clair.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-allee-pietonne-gris-clair-bordure-noire.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-moderne-gris-fonce-clair.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-allee-carrossable-noir-contrastant.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-motif-animalier.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-detail-finition-bicolore-terracotta-beige.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/rs2.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-motif-croix-occitane-terracotta.jpg-scaled.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-residence-motif-carre-noir.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-cour-residence-palmier-motif-carre.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-esplanade-commerciale-grand-trafic-beige.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-motif-geometrique-3d-noir-blanc.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-application-technique-margelle-piscine.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-claire-jardin-fleuri.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-campagne-naturelle.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-famille-motif-fleur.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-escalier-moderne-led-gris-noir.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-gris-decor-rose-des-vents.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-plage-piscine-beige-naturel-paysager.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-contour-piscine-terrasse-gris-anthracite.jpg.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/resistone-terrasse-design-blanche-bordure-noire.jpg-scaled.jpeg',
    'https://packity.ma/wp-content/uploads/2025/11/Surface-uniforme-drainante-securisee-et-elegante.png'
  ];

  return (
    <>
      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-white mb-6">Contactez-Nous</h1>
            <p className="text-2xl text-white/90 max-w-3xl mx-auto">
              Notre équipe d'experts est à votre disposition pour répondre à toutes vos questions 
              et vous accompagner dans votre projet
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form - 2 columns */}
            <div className="lg:col-span-2">
              <Card className="p-8 border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Send className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl">Envoyez-nous un Message</h2>
                    <p className="text-slate-600">Réponse garantie sous 24h</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Type */}
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">
                      Vous êtes*
                    </label>
                    <Select 
                      value={formData.contactType} 
                      onValueChange={(value) => setFormData({ ...formData, contactType: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez votre profil" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="particulier">Particulier</SelectItem>
                        <SelectItem value="architecte">Architecte / Paysagiste</SelectItem>
                        <SelectItem value="installateur">Installateur</SelectItem>
                        <SelectItem value="revendeur">Revendeur / Distributeur</SelectItem>
                        <SelectItem value="maitre-oeuvre">Maître d'Œuvre</SelectItem>
                        <SelectItem value="autre">Autre Professionnel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Name & Company */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Votre Nom*
                      </label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Jean Dupont"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Société (optionnel)
                      </label>
                      <Input
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Nom de votre entreprise"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Email*
                      </label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jean@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Téléphone*
                      </label>
                      <Input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+33 6 12 34 56 78"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Type de Projet
                      </label>
                      <Select 
                        value={formData.projectType} 
                        onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="piscine">Contour de Piscine</SelectItem>
                          <SelectItem value="terrasse">Terrasse / Patio</SelectItem>
                          <SelectItem value="allee">Allée Carrossable</SelectItem>
                          <SelectItem value="escalier">Escalier</SelectItem>
                          <SelectItem value="commercial">Projet Commercial</SelectItem>
                          <SelectItem value="autre">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Surface (m²)
                      </label>
                      <Input
                        value={formData.surface}
                        onChange={(e) => setFormData({ ...formData, surface: e.target.value })}
                        placeholder="Ex: 50"
                        type="number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-slate-700">
                        Code Postal*
                      </label>
                      <Input
                        required
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        placeholder="75001"
                      />
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">
                      Échéance Souhaitée
                    </label>
                    <Select 
                      value={formData.timeline} 
                      onValueChange={(value) => setFormData({ ...formData, timeline: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Quand souhaitez-vous réaliser votre projet?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="urgent">Urgent (moins d'1 mois)</SelectItem>
                        <SelectItem value="1-3mois">1 à 3 mois</SelectItem>
                        <SelectItem value="3-6mois">3 à 6 mois</SelectItem>
                        <SelectItem value="6mois+">Plus de 6 mois</SelectItem>
                        <SelectItem value="etude">En phase d'étude</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">
                      Votre Message / Description du Projet*
                    </label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Décrivez votre projet, vos attentes, vos contraintes, joignez des photos si possible..."
                      rows={6}
                      className="w-full"
                    />
                  </div>

                  {/* Submit */}
                  <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg"
                  >
                    <Send className="mr-2 w-5 h-5" />
                    Envoyer Ma Demande
                  </Button>

                  <p className="text-xs text-slate-500 text-center">
                    ✓ Gratuit ✓ Sans engagement ✓ Réponse sous 24h
                  </p>
                </form>
              </Card>
            </div>

            {/* Sidebar Info - 1 column */}
            <div className="space-y-6">
              {/* Contact Info */}
              <Card className="p-6 border-2 border-slate-200">
                <h3 className="text-xl mb-6">Coordonnées</h3>
                
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Siège Social</div>
                      <div className="text-slate-900 leading-relaxed">
                        Resipro S.A.R.L.<br />
                        402 Bd Zerktouni<br />
                        20040 Casablanca<br />
                        Maroc
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                      <Mail className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Email</div>
                      <a href="mailto:contact@resistone.com" className="text-blue-600 hover:underline">
                        contact@resistone.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                      <Phone className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Téléphone</div>
                      <a href="tel:+212522000000" className="text-blue-600 hover:underline">
                        +212 522 00 00 00
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-amber-100 rounded-lg flex-shrink-0">
                      <Clock className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Horaires</div>
                      <div className="text-slate-900">
                        Lun - Ven: 9h00 - 18h00<br />
                        Samedi: 9h00 - 13h00<br />
                        <span className="text-slate-500">Dimanche: Fermé</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Quick Contact Options */}
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
                <h3 className="text-lg mb-4">Besoin d'une Réponse Rapide?</h3>
                
                <div className="space-y-3">
                  <a 
                    href="tel:+212522000000"
                    className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-all"
                  >
                    <Phone className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-sm">Appelez-nous</div>
                      <div className="text-xs text-slate-500">Conseil immédiat</div>
                    </div>
                  </a>

                  <a 
                    href="mailto:contact@resistone.com"
                    className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-all"
                  >
                    <Mail className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="text-sm">Envoyez un email</div>
                      <div className="text-xs text-slate-500">Réponse sous 24h</div>
                    </div>
                  </a>
                </div>
              </Card>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 text-center">
                  <div className="text-2xl text-blue-600 mb-1">24h</div>
                  <div className="text-xs text-slate-600">Réponse Garantie</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl text-green-600 mb-1">5000+</div>
                  <div className="text-xs text-slate-600">Projets Réalisés</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie de Réalisations */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-blue-900">Portfolio Resistone</span>
            </div>
            <h2 className="mb-4">Nos Réalisations Exceptionnelles</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Découvrez nos projets de revêtements drainants au Maroc et à l'international : terrasses, plages de piscine, 
              allées carrossables, escaliers et espaces commerciaux
            </p>
          </motion.div>

          {/* Grille de photos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {realisationsGallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="group relative aspect-square overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Réalisation Resistone ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white text-sm">
                      Projet Resistone #{index + 1}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Après galerie */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-600 mb-6">
              Inspiré par nos réalisations ? Contactez-nous pour concrétiser votre projet !
            </p>
            <Button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-6 text-lg"
            >
              <Send className="mr-2 w-5 h-5" />
              Demander un Devis Gratuit
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
