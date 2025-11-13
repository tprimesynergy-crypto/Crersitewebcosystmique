import { motion } from 'framer-motion';
import { Star, Quote, MapPin, Calendar } from 'lucide-react';
import { Card } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    name: 'Sarah Filali & Hicham Alaoui',
    location: 'Rabat',
    project: 'Terrasse & Contour Piscine',
    rating: 5,
    date: 'Octobre 2024',
    text: 'Nous avions peur du jaunissement après avoir lu des avis sur d\'autres marques. Avec Resistone, 2 ans après, notre terrasse en Blanc de Carrare est toujours aussi éclatante! Zéro flaque d\'eau, mes enfants courent pieds nus en toute sécurité. Un vrai bonheur.',
    highlight: 'Toujours aussi blanc après 2 ans!',
    verified: true,
    before: 'Carrelage fissuré et glissant',
    after: 'Surface uniforme et sécurisée'
  },
  {
    name: 'Fouad Alami',
    location: 'Casablanca',
    project: 'Allée Carrossable & Parking',
    rating: 5,
    date: 'Septembre 2024',
    text: 'En tant qu\'architecte, j\'ai spécifié Resistone pour mon propre projet. La finition est impeccable. Le système carrossable tient parfaitement, même avec le passage quotidien de nos deux voitures. L\'aspect esthétique fait l\'admiration de tous nos voisins.',
    highlight: 'Recommandé par un architecte!',
    verified: true,
    profession: 'Architecte DPLG'
  },
  {
    name: 'Famille Sbaii',
    location: 'Casablanca',
    project: 'Tour de Piscine & Patio',
    rating: 5,
    date: 'Août 2024',
    text: 'Climat très chaud et ensoleillé chez nous. Après 18 mois, la couleur Jaune de Sienne est exactement la même qu\'au premier jour. Le sol reste frais sous les pieds même en plein soleil. L\'entretien est ultra simple: un coup de jet d\'eau et c\'est parfait.',
    highlight: 'Résiste à la chaleur extrême!',
    verified: true,
    climate: 'Climat saharien'
  },
  {
    name: 'Ali Bennis',
    location: 'Marrakech',
    project: 'Escalier Extérieur Rénové',
    rating: 5,
    date: 'Juillet 2024',
    text: 'Notre vieil escalier en béton était fissuré et dangereux. Resistone l\'a transformé sans démolition! La surface antidérapante nous rassure, surtout pour ma mère âgée. En plus, l\'aspect esthétique a valorisé toute notre entrée. Excellent investissement.',
    highlight: 'Rénovation sans démolition!',
    verified: true
  }
];

const stats = [
  { value: '5000+', label: 'Projets Réalisés' },
  { value: '15 ans', label: 'd\'Expertise Résine' },
  { value: '4.8/5', label: 'Satisfaction Client' },
  { value: '98%', label: 'Recommandations' }
];

export function SocialProof() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Ce Que Disent Nos Clients</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Des milliers de propriétaires et professionnels ont fait confiance à Resistone. 
            Découvrez leurs témoignages authentiques.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-white border-blue-100">
                <div className="text-3xl md:text-4xl text-blue-600 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all border-2 hover:border-blue-200">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600">
                      <AvatarFallback className="text-white">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg">{testimonial.name}</h4>
                        {testimonial.verified && (
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            ✓ Vérifié
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div className="relative mb-4">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-blue-100" />
                  <p className="text-slate-700 leading-relaxed pl-6 italic">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* Highlight */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-4">
                  <p className="text-sm text-blue-900">
                    <strong>💎 Point Fort:</strong> {testimonial.highlight}
                  </p>
                </div>

                {/* Project Details */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" className="text-xs">
                    {testimonial.project}
                  </Badge>
                  {testimonial.profession && (
                    <Badge variant="outline" className="text-xs bg-purple-50">
                      {testimonial.profession}
                    </Badge>
                  )}
                  {testimonial.climate && (
                    <Badge variant="outline" className="text-xs bg-orange-50">
                      {testimonial.climate}
                    </Badge>
                  )}
                </div>

                {/* Before/After or Savings */}
                {(testimonial.before || (testimonial as any).savings) && (
                  <div className="pt-4 border-t border-slate-200">
                    {testimonial.before && (
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Avant</div>
                          <div className="text-red-600">{testimonial.before}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Après</div>
                          <div className="text-green-600">{testimonial.after}</div>
                        </div>
                      </div>
                    )}
                    {(testimonial as any).savings && (
                      <div className="text-sm text-green-700">
                        💰 {(testimonial as any).savings}
                      </div>
                    )}
                  </div>
                )}

                {/* Date */}
                <div className="flex items-center gap-1 text-xs text-slate-400 mt-4">
                  <Calendar className="w-3 h-3" />
                  {testimonial.date}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Before/After Visual Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-center text-2xl mb-8">Transformations Avant/Après</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src="https://packity.ma/wp-content/uploads/2025/11/Carrelage-fissure-joints-encrasses-risque-de-glissade.png"
                  alt="Avant Resistone"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded">
                  Avant
                </div>
              </div>
              <div className="p-4 bg-red-50">
                <p className="text-sm text-slate-700">
                  ❌ Carrelage fissuré, joints encrassés, risque de glissade
                </p>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src="https://packity.ma/wp-content/uploads/2025/11/Surface-uniforme-drainante-securisee-et-elegante.png"
                  alt="Après Resistone"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded">
                  Après Resistone
                </div>
              </div>
              <div className="p-4 bg-green-50">
                <p className="text-sm text-slate-700">
                  ✅ Surface uniforme, drainante, sécurisée et élégante
                </p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center gap-2 text-slate-600">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                ✓
              </div>
              <div className="text-left">
                <div className="text-sm">Garantie</div>
                <div>10 ans</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                🏆
              </div>
              <div className="text-left">
                <div className="text-sm">Certifié</div>
                <div>ISO 9001</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                🇫🇷
              </div>
              <div className="text-left">
                <div className="text-sm">Installateurs</div>
                <div>France & Maroc</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
