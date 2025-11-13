import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, Award } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    surface: '',
    postalCode: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Demande envoyée avec succès! 🎉', {
      description: 'Un expert Resistone vous contactera sous 24h. +50 points engagement!'
    });
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: '',
      surface: '',
      postalCode: '',
      message: ''
    });
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-slate-50" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Démarrez Votre Projet Aujourd'hui</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Devis gratuit et sans engagement. Réponse garantie sous 24h.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 border-2 border-blue-200">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Send className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-2xl">Formulaire de Contact</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-slate-700">Votre Nom*</label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jean Dupont"
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">Email*</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jean@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">Téléphone*</label>
                    <Input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-700">Type de Projet*</label>
                  <Select value={formData.projectType} onValueChange={(value) => setFormData({ ...formData, projectType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez votre projet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="piscine">Contour de Piscine</SelectItem>
                      <SelectItem value="terrasse">Terrasse / Patio</SelectItem>
                      <SelectItem value="allee">Allée Carrossable</SelectItem>
                      <SelectItem value="escalier">Escalier / Rénovation</SelectItem>
                      <SelectItem value="autre">Autre Projet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">Surface Estimée</label>
                    <Input
                      value={formData.surface}
                      onChange={(e) => setFormData({ ...formData, surface: e.target.value })}
                      placeholder="50 m²"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-slate-700">Code Postal*</label>
                    <Input
                      required
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="75001"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-700">Message / Description du Projet</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre projet, vos attentes, vos contraintes..."
                    rows={4}
                    className="w-full"
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg">
                  <Send className="mr-2 w-5 h-5" />
                  Obtenir Mon Devis Gratuit
                </Button>

                <p className="text-xs text-slate-500 text-center">
                  ✓ Gratuit ✓ Sans engagement ✓ Réponse sous 24h
                </p>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Company Info */}
            <Card className="p-6 border-2 border-slate-200">
              <h3 className="text-xl mb-6">Coordonnées</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Siège Social</div>
                    <div className="text-slate-900">
                      402 Bd Zerktouni<br />
                      20040 Casablanca<br />
                      Maroc
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Mail className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Email</div>
                    <a href="mailto:contact@resistone.ma" className="text-blue-600 hover:underline">
                      contact@resistone.ma
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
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
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Horaires</div>
                    <div className="text-slate-900">
                      Lun - Ven: 9h00 - 18h00<br />
                      Sam: 9h00 - 13h00
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Why Choose Us */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl">Pourquoi Resistone?</h3>
              </div>
              
              <ul className="space-y-3">
                {[
                  'Garantie 10 ans anti-jaunissement unique sur le marché',
                  'Réseau d\'installateurs certifiés et formés',
                  'Support technique et accompagnement projet',
                  'Technologie 100% polyuréthane aliphatique premium',
                  '15 ans d\'expertise résine haute performance'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-700">
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white">✓</span>
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Trust Signals */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="p-4 text-center">
                <div className="text-2xl text-blue-600 mb-1">5000+</div>
                <div className="text-xs text-slate-600">Projets Réalisés</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl text-green-600 mb-1">4.8/5</div>
                <div className="text-xs text-slate-600">Satisfaction</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl text-purple-600 mb-1">98%</div>
                <div className="text-xs text-slate-600">Recommandent</div>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
