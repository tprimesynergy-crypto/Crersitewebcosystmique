import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Search, Tag, TrendingUp, BookOpen, ArrowRight, Sparkles, Filter } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/features/figma/ImageWithFallback';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: number;
  category: string;
  tags: string[];
  featured: boolean;
  views: number;
  imageQuery: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Résine Aliphatique vs Aromatique: Le Guide Complet 2025',
    slug: 'resine-aliphatique-vs-aromatique-guide-complet',
    excerpt: 'Découvrez pourquoi la résine polyuréthane aliphatique est la seule solution qui garantit une stabilité parfaite de la couleur pendant des décennies.',
    content: '',
    author: {
      name: 'Hind Gaouti',
      avatar: 'professional engineer'
    },
    publishedAt: '2025-11-01',
    readTime: 8,
    category: 'Technologie',
    tags: ['résine', 'anti-jaunissement', 'chimie'],
    featured: true,
    views: 2847,
    imageQuery: 'chemical laboratory research'
  },
  {
    id: '2',
    title: '10 Erreurs à Éviter Lors de l\'Installation d\'un Sol Drainant',
    slug: '10-erreurs-installation-sol-drainant',
    excerpt: 'Les installateurs professionnels révèlent les pièges les plus courants qui peuvent compromettre la longévité de votre revêtement.',
    content: '',
    author: {
      name: 'Reda Abir',
      avatar: 'construction worker'
    },
    publishedAt: '2025-10-28',
    readTime: 6,
    category: 'Installation',
    tags: ['installation', 'professionnels', 'erreurs courantes'],
    featured: true,
    views: 1923,
    imageQuery: 'construction installation outdoor'
  },
  {
    id: '3',
    title: 'Sol Drainant Autour de Piscine: 5 Avantages Méconnus',
    slug: 'sol-drainant-piscine-avantages',
    excerpt: 'Au-delà de la sécurité et de l\'esthétique, le sol drainant Resistone offre des bénéfices cachés que peu connaissent.',
    content: '',
    author: {
      name: 'Sarah Filali',
      avatar: 'landscape architect'
    },
    publishedAt: '2025-10-25',
    readTime: 5,
    category: 'Applications',
    tags: ['piscine', 'sécurité', 'drainage'],
    featured: false,
    views: 1567,
    imageQuery: 'luxury swimming pool deck'
  },
  {
    id: '4',
    title: 'Conformité PMR: Le Sol Drainant comme Solution Accessible',
    slug: 'conformite-pmr-sol-drainant-accessible',
    excerpt: 'Comment le revêtement drainant répond aux normes d\'accessibilité pour les personnes à mobilité réduite dans les projets AEC.',
    content: '',
    author: {
      name: 'Hicham Alaoui',
      avatar: 'architect drafting'
    },
    publishedAt: '2025-10-20',
    readTime: 7,
    category: 'Réglementation',
    tags: ['PMR', 'accessibilité', 'normes'],
    featured: false,
    views: 892,
    imageQuery: 'wheelchair accessibility ramp'
  },
  {
    id: '5',
    title: 'Couleur Jaune de Sienne: Pourquoi C\'est Le Choix N°1 au Maroc',
    slug: 'couleur-jaune-sienne-maroc',
    excerpt: 'Analyse des tendances de couleurs dans les projets résidentiels et commerciaux marocains en 2024-2025.',
    content: '',
    author: {
      name: 'Fouad Alami',
      avatar: 'interior designer'
    },
    publishedAt: '2025-10-15',
    readTime: 4,
    category: 'Design',
    tags: ['couleurs', 'tendances', 'Maroc'],
    featured: false,
    views: 1245,
    imageQuery: 'moroccan architecture yellow'
  },
  {
    id: '6',
    title: 'Entretien Sol Drainant: Le Guide Complet 4 Saisons',
    slug: 'entretien-sol-drainant-guide-4-saisons',
    excerpt: 'Conseils d\'entretien adaptés à chaque saison pour maximiser la durée de vie de votre revêtement drainant.',
    content: '',
    author: {
      name: 'Mourad Sbaii',
      avatar: 'maintenance worker'
    },
    publishedAt: '2025-10-10',
    readTime: 6,
    category: 'Entretien',
    tags: ['entretien', 'maintenance', 'durabilité'],
    featured: false,
    views: 1678,
    imageQuery: 'pressure washing outdoor floor'
  }
];

const categories = [
  { name: 'Tous', slug: 'all', count: blogPosts.length, icon: '📚' },
  { name: 'Technologie', slug: 'technologie', count: 1, icon: '🔬' },
  { name: 'Installation', slug: 'installation', count: 1, icon: '🔨' },
  { name: 'Applications', slug: 'applications', count: 1, icon: '🏗️' },
  { name: 'Réglementation', slug: 'reglementation', count: 1, icon: '📋' },
  { name: 'Design', slug: 'design', count: 1, icon: '🎨' },
  { name: 'Entretien', slug: 'entretien', count: 1, icon: '🧹' }
];

interface BlogPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  const filteredPosts = blogPosts
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || post.category.toLowerCase() === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') {
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
      return b.views - a.views;
    });

  const featuredPosts = blogPosts.filter(post => post.featured);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handlePostClick = (slug: string) => {
    onNavigate('blog-post', slug);
  };

  return (
    <>
      {/* Hero Section - Improved */}
      <section className="relative py-24 md:py-40 px-4 md:px-6 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        </div>

        {/* Floating elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-blue-400/30"
            >
              <Sparkles className="w-5 h-5 text-blue-300" />
              <span className="text-sm tracking-wide">Le Blog Resistone</span>
              <BookOpen className="w-5 h-5 text-blue-300" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6 text-5xl md:text-6xl lg:text-7xl"
            >
              Expertise & Innovations<br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Revêtements Drainants
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed"
            >
              Guides techniques, études de cas et conseils d'experts<br className="hidden md:block" />
              pour professionnels et particuliers
            </motion.p>
          </motion.div>

          {/* Search Bar - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-300 group-focus-within:text-blue-200 transition-colors" />
              <Input
                type="text"
                placeholder="Rechercher des articles (installation, piscine, résine...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-16 pr-6 py-7 text-lg bg-white/10 backdrop-blur-md border-2 border-white/20 text-white placeholder:text-blue-200/60 rounded-2xl focus:border-blue-400/50 focus:bg-white/15 transition-all shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 mt-12"
          >
            <div className="text-center">
              <div className="text-4xl mb-1">{blogPosts.length}</div>
              <div className="text-sm text-blue-200">Articles</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-1">{categories.length - 1}</div>
              <div className="text-sm text-blue-200">Catégories</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-1">10k+</div>
              <div className="text-sm text-blue-200">Lecteurs/mois</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories & Filters - Sticky & Enhanced */}
      <section className="py-6 px-4 md:px-6 bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-[73px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category.slug}
                  onClick={() => setSelectedCategory(category.slug)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-5 py-2.5 rounded-xl transition-all shadow-sm ${
                    selectedCategory === category.slug
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                  <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                    selectedCategory === category.slug
                      ? 'bg-white/20'
                      : 'bg-slate-100'
                  }`}>
                    {category.count}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-2 border border-slate-200">
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="text-sm text-slate-600">Trier:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'recent' | 'popular')}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="recent">Plus récents</option>
                <option value="popular">Plus populaires</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts - Hero Layout */}
      {selectedCategory === 'all' && searchQuery === '' && (
        <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl">Articles à la Une</h2>
              </div>
              <p className="text-lg text-slate-600">Les contenus les plus populaires et pertinents du moment</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  onClick={() => handlePostClick(post.slug)}
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer border-2 border-transparent hover:border-blue-500/20 bg-white">
                    <div className="relative h-72 overflow-hidden">
                      <ImageWithFallback
                        src={`https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1000&q=80`}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <Badge className="absolute top-6 left-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0 shadow-lg text-sm px-4 py-1.5">
                        {post.category}
                      </Badge>

                      <div className="absolute bottom-6 left-6 right-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <Button className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl">
                          Lire l'article
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <h3 className="text-2xl md:text-3xl mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                        {post.title}
                      </h3>
                      
                      <p className="text-slate-600 mb-6 line-clamp-2 text-lg leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center gap-6 text-sm text-slate-500 mb-6 pb-6 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span>{formatDate(post.publishedAt)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-600" />
                          <span>{post.readTime} min</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                          <span>{post.views.toLocaleString()} vues</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg">
                            {post.author.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-sm text-slate-600">Par</div>
                            <div>{post.author.name}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts Grid - Modern Cards */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl mb-3">
              {selectedCategory === 'all' ? 'Tous les Articles' : `${categories.find(c => c.slug === selectedCategory)?.name}`}
            </h2>
            <p className="text-lg text-slate-600">
              {filteredPosts.length} article{filteredPosts.length > 1 ? 's' : ''} trouvé{filteredPosts.length > 1 ? 's' : ''}
            </p>
          </motion.div>

          {filteredPosts.length === 0 ? (
            <Card className="p-16 text-center bg-slate-50 border-2 border-dashed border-slate-300">
              <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-2xl mb-3">Aucun article trouvé</h3>
              <p className="text-slate-600 mb-6 text-lg">
                Essayez d'autres mots-clés ou catégories
              </p>
              <Button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Réinitialiser les filtres
              </Button>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handlePostClick(post.slug)}
                >
                  <Card className="overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col group cursor-pointer border border-slate-200 hover:border-blue-500/30">
                    <div className="relative h-56 overflow-hidden">
                      <ImageWithFallback
                        src={`https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80`}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <Badge className="absolute top-4 left-4 bg-blue-600 text-white border-0 shadow-md">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                        {post.title}
                      </h3>
                      
                      <p className="text-sm text-slate-600 mb-4 line-clamp-3 flex-1 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{post.readTime} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{formatDate(post.publishedAt)}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA - Enhanced */}
      <section className="py-20 md:py-28 px-4 md:px-6 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:48px_48px]"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block p-3 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-white mb-6 text-4xl md:text-5xl">Restez Informé des Dernières Innovations</h2>
            <p className="text-blue-100 text-xl mb-10 leading-relaxed">
              Recevez nos guides techniques, études de cas et conseils d'experts<br className="hidden md:block" />
              directement dans votre boîte mail
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <Input
                type="email"
                placeholder="votre@email.com"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder:text-blue-200 h-14 text-lg rounded-xl focus:border-white/50"
              />
              <Button className="bg-white text-blue-600 hover:bg-blue-50 h-14 px-8 text-lg shadow-xl rounded-xl">
                S'abonner
              </Button>
            </div>

            <p className="text-sm text-blue-200 mt-6">
              📧 Nous envoyons 2 emails par mois maximum. Désabonnement en 1 clic.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
