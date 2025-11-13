import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { MapPin, Calendar, Ruler, Eye, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectsGalleryProps {
  onNavigate?: (page: string, slug?: string) => void;
}

interface Project {
  id: number;
  title: string;
  location: string;
  type: string;
  surface: string;
  date: string;
  image: string;
  description: string;
  color: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Terrasse Contemporaine',
    location: 'Rabat',
    type: 'Terrasse',
    surface: '45 m²',
    date: 'Mars 2024',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Terrasse-Contemporaine.png',
    description: 'Magnifique terrasse en moquette de pierre couleur Blanc Carrare avec finition lisse. Surface drainante parfaite pour l\'extérieur.',
    color: 'Blanc Carrare',
    tags: ['Résidentiel', 'Drainant', 'Moderne']
  },
  {
    id: 2,
    title: 'Contour de Piscine Luxe',
    location: 'Casablanca',
    type: 'Piscine',
    surface: '62 m²',
    date: 'Février 2024',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Contour-de-Piscine-Luxe.png',
    description: 'Plage de piscine en granulats Brèche Pernice. Surface antidérapante et drainante, idéale pour les bords de piscine.',
    color: 'Brèche Pernice',
    tags: ['Piscine', 'Antidérapant', 'Luxe']
  },
  {
    id: 3,
    title: 'Allée Carrossable',
    location: 'Marrakech',
    type: 'Allée',
    surface: '80 m²',
    date: 'Janvier 2024',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Allee-Carrossable.png',
    description: 'Allée carrossable en Noir Basalte. Résistance aux charges lourdes avec système drainant intégré.',
    color: 'Noir Basalte',
    tags: ['Carrossable', 'Durable', 'Drainant']
  },
  {
    id: 4,
    title: 'Terrasse de Restaurant',
    location: 'Tanger',
    type: 'Commercial',
    surface: '120 m²',
    date: 'Décembre 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Terrasse-de-Restaurant.png',
    description: 'Terrasse commerciale haute fréquentation en Jaune de Sienne. Installation drainante pour évacuation rapide des eaux.',
    color: 'Jaune de Sienne',
    tags: ['Commercial', 'Haute Fréquentation', 'Drainant']
  },
  {
    id: 5,
    title: 'Jardin Zen Méditerranéen',
    location: 'Fès',
    type: 'Jardin',
    surface: '35 m²',
    date: 'Novembre 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Jardin-Zen-Mediterraneen.png',
    description: 'Chemin de jardin en Rouge de Vérone. Ambiance chaleureuse avec finition naturelle perméable.',
    color: 'Rouge de Vérone',
    tags: ['Jardin', 'Zen', 'Naturel']
  },
  {
    id: 6,
    title: 'Parking Écologique',
    location: 'Agadir',
    type: 'Parking',
    surface: '200 m²',
    date: 'Octobre 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Parking-Ecologique.png',
    description: 'Parking perméable en Noir Ebène. Solution écologique avec infiltration naturelle des eaux pluviales.',
    color: 'Noir Ebène',
    tags: ['Parking', 'Écologique', 'Perméable']
  },
  {
    id: 7,
    title: 'Cour Intérieure',
    location: 'Essaouira',
    type: 'Cour',
    surface: '55 m²',
    date: 'Septembre 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Cour-Interieure.png',
    description: 'Cour intérieure en Jaune de Sienne. Finition élégante avec système drainant pour éviter les flaques.',
    color: 'Jaune de Sienne',
    tags: ['Résidentiel', 'Élégant', 'Drainant']
  },
  {
    id: 8,
    title: 'Plage de Piscine Moderne',
    location: 'Tanger',
    type: 'Piscine',
    surface: '70 m²',
    date: 'Août 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Plage-de-Piscine-Moderne.png',
    description: 'Tour de piscine contemporain en Blanc Carrare. Surface rafraîchissante et antidérapante même mouillée.',
    color: 'Blanc Carrare',
    tags: ['Piscine', 'Moderne', 'Sécurisé']
  },
  {
    id: 9,
    title: 'Terrasse de Villa',
    location: 'Meknès',
    type: 'Terrasse',
    surface: '90 m²',
    date: 'Juillet 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/terrasse-de-villa-resistone-.jpg',
    description: 'Grande terrasse de villa en Gris Original. Vue mer avec surface drainante haute performance.',
    color: 'Gris Original',
    tags: ['Villa', 'Vue Mer', 'Premium']
  },
  {
    id: 10,
    title: 'Allée Piétonne',
    location: 'Oujda',
    type: 'Allée',
    surface: '40 m²',
    date: 'Juin 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Alle-pietone-resistone.jpg',
    description: 'Allée piétonne en Noir Ébène. Ambiance moderne avec drainage naturel intégré.',
    color: 'Noir Ébène',
    tags: ['Piéton', 'Méditerranéen', 'Naturel']
  },
  {
    id: 11,
    title: 'Spa Extérieur',
    location: 'Tétouan',
    type: 'Spa',
    surface: '25 m²',
    date: 'Mai 2023',
    image: 'https://packity.ma/wp-content/uploads/2025/11/Espace-spa-en-Noir-Basalte.png',
    description: 'Espace spa en Noir Basalte. Surface antidérapante avec évacuation optimale de l\'eau.',
    color: 'Noir Basalte',
    tags: ['Spa', 'Relaxation', 'Haut de Gamme']
  }
];

export function ProjectsGallery({ onNavigate }: ProjectsGalleryProps = {}) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filters = ['all', 'Terrasse', 'Piscine', 'Allée', 'Commercial', 'Jardin'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <section id="gallery" className="py-20 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-emerald-100 text-emerald-800 border-emerald-200">
            Nos Réalisations
          </Badge>
          <h2 className="mb-4">Plus de 500 Projets Réalisés</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Découvrez nos installations de moquette de pierre à travers la Côte d'Azur. 
            Terrasses, piscines, allées, parkings... Des réalisations durables et esthétiques.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === f
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {f === 'all' ? 'Tous' : f}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <Card 
                  className="overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-slate-200">
                    <ImageWithFallback
                      src={project.image.startsWith('http') ? project.image : `https://source.unsplash.com/800x600/?${encodeURIComponent(project.image)}`}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="flex items-center gap-2 text-sm">
                          <Eye className="w-4 h-4" />
                          Voir les détails
                        </p>
                      </div>
                    </div>
                    
                    {/* Badge Type */}
                    <Badge className="absolute top-4 right-4 bg-white text-slate-900">
                      {project.type}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="mb-2">{project.title}</h3>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{project.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-slate-600">
                        <Ruler className="w-4 h-4" />
                        <span className="text-sm">{project.surface}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{project.date}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 2).map((tag, i) => (
                        <Badge 
                          key={i} 
                          variant="outline" 
                          className="text-xs bg-slate-50"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-600 mb-4">
            Vous avez un projet similaire ? Contactez-nous pour un devis gratuit
          </p>
          <button 
            onClick={() => onNavigate?.('contact')}
            className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Demander un Devis Gratuit
          </button>
        </motion.div>
      </div>

      {/* Modal détails projet */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>
                  Détails du projet de moquette de pierre Resistone
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Image principale */}
                <div className="relative h-96 rounded-lg overflow-hidden bg-slate-200">
                  <ImageWithFallback
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Informations */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Localisation</p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      {selectedProject.location}
                    </p>
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Surface</p>
                    <p className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-emerald-600" />
                      {selectedProject.surface}
                    </p>
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Date</p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      {selectedProject.date}
                    </p>
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Couleur</p>
                    <p className="text-emerald-600">{selectedProject.color}</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="mb-2">Description du Projet</h3>
                  <p className="text-slate-600">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="mb-2">Caractéristiques</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, i) => (
                      <Badge key={i} className="bg-emerald-100 text-emerald-800 border-emerald-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-emerald-50 to-blue-50 p-6 rounded-lg">
                  <h3 className="mb-2">Projet Similaire ?</h3>
                  <p className="text-slate-600 mb-4">
                    Contactez-nous pour obtenir un devis gratuit et personnalisé pour votre projet.
                  </p>
                  <button 
                    onClick={() => onNavigate?.('contact')}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Demander un Devis
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
