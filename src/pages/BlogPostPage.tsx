import { motion } from 'framer-motion';
import { Calendar, Clock, User, Tag, Share2, Facebook, Linkedin, Twitter, ArrowLeft, ArrowRight, BookOpen, TrendingUp, Copy, Check } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ImageWithFallback } from '../components/features/figma/ImageWithFallback';
import { toast } from 'sonner';
import { useState } from 'react';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (page: string, slug?: string) => void;
}

// Mock data - en production, ceci viendrait de WordPress via GraphQL
const mockPost = {
  title: 'Résine Aliphatique vs Aromatique: Le Guide Complet 2025',
  slug: 'resine-aliphatique-vs-aromatique-guide-complet',
  excerpt: 'Découvrez pourquoi la résine polyuréthane aliphatique est la seule solution qui garantit une stabilité parfaite de la couleur pendant des décennies.',
  content: `
    <h2>Introduction: Le Dilemme du Jaunissement</h2>
    <p>Si vous envisagez un revêtement de sol en résine pour votre terrasse, contour de piscine ou allée, vous avez probablement entendu parler du problème du jaunissement. C'est LA question que tous nos clients nous posent: "Est-ce que ça va jaunir au soleil?"</p>
    
    <p>La réponse dépend entièrement du type de résine utilisée. Et cette différence chimique peut faire toute la différence entre un investissement durable et une déception coûteuse.</p>

    <h2>Chimie Simplifiée: Pourquoi Certaines Résines Jaunissent</h2>
    
    <h3>Les Résines Aromatiques (Époxy & PU Bas de Gamme)</h3>
    <p>Les résines aromatiques contiennent des cycles benzéniques dans leur structure moléculaire. Sous l'effet des rayons UV du soleil, ces cycles subissent une oxydation qui provoque:</p>
    <ul>
      <li><strong>Jaunissement progressif</strong> - visible dès 6-12 mois</li>
      <li><strong>Blanchiment</strong> - après 2-3 ans d'exposition</li>
      <li><strong>Fissuration</strong> - due à la dégradation de la structure</li>
      <li><strong>Perte de transparence</strong> - l'effet "plastique jauni"</li>
    </ul>

    <div class="bg-red-50 border-l-4 border-red-600 p-6 my-8 rounded-r-lg">
      <h4 class="text-red-900 mb-2 text-lg font-semibold">⚠️ Attention aux Fausses Promesses</h4>
      <p class="text-red-800">Certains fabricants ajoutent des inhibiteurs UV à leurs résines aromatiques. Cela ralentit le processus, mais ne l'empêche pas. Le jaunissement finit toujours par apparaître.</p>
    </div>

    <h3>Les Résines Aliphatiques (Polyuréthane Premium)</h3>
    <p>Les résines aliphatiques, comme notre RESI BIND PU AL 2K, ont une structure moléculaire linéaire sans cycles aromatiques. Résultat:</p>
    <ul>
      <li><strong>Stabilité UV totale</strong> - zéro jaunissement même après 10+ ans</li>
      <li><strong>Transparence permanente</strong> - la couleur des granulats reste éclatante</li>
      <li><strong>Résistance chimique</strong> - chlore, sel, produits d'entretien</li>
      <li><strong>Flexibilité maintenue</strong> - suit les mouvements du support</li>
    </ul>

    <h2>Tests en Conditions Extrêmes: Les Preuves</h2>
    <p>Nos échantillons sont soumis à des tests accélérés de vieillissement UV (norme ISO 4892-2) équivalent à 20 ans d'exposition au soleil marocain.</p>

    <table class="w-full my-8 border-collapse shadow-sm">
      <thead>
        <tr class="bg-slate-100">
          <th class="p-4 text-left border border-slate-200">Critère</th>
          <th class="p-4 text-left border border-slate-200">Résine Aromatique</th>
          <th class="p-4 text-left border border-slate-200">Resistone Aliphatique</th>
        </tr>
      </thead>
      <tbody>
        <tr class="bg-white">
          <td class="p-4 border border-slate-200 font-medium">Variation de couleur (ΔE)</td>
          <td class="p-4 border border-slate-200 text-red-600 font-semibold">15.2 (visible à l'œil nu)</td>
          <td class="p-4 border border-slate-200 text-green-600 font-semibold">0.8 (imperceptible)</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-4 border border-slate-200 font-medium">Brillance conservée</td>
          <td class="p-4 border border-slate-200 text-red-600 font-semibold">42%</td>
          <td class="p-4 border border-slate-200 text-green-600 font-semibold">96%</td>
        </tr>
        <tr class="bg-white">
          <td class="p-4 border border-slate-200 font-medium">Résistance à la traction</td>
          <td class="p-4 border border-slate-200 text-red-600 font-semibold">-38%</td>
          <td class="p-4 border border-slate-200 text-green-600 font-semibold">-2%</td>
        </tr>
      </tbody>
    </table>

    <h2>Impact Économique: Le Vrai Coût Total</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      <div class="bg-red-50 p-6 rounded-xl border border-red-200">
        <h4 class="text-red-900 mb-4 text-lg font-semibold">❌ Résine Aromatique</h4>
        <ul class="space-y-2 text-sm text-red-800">
          <li>✗ Jaunissement visible après 1-2 ans</li>
          <li>✗ Réfection nécessaire tous les 5-7 ans</li>
          <li>✗ Dévalorisation esthétique</li>
          <li>✗ Coûts de maintenance élevés</li>
        </ul>
      </div>
      
      <div class="bg-green-50 p-6 rounded-xl border border-green-200">
        <h4 class="text-green-900 mb-4 text-lg font-semibold">✅ Resistone Aliphatique</h4>
        <ul class="space-y-2 text-sm text-green-800">
          <li>✓ Stabilité parfaite 10+ ans</li>
          <li>✓ Garantie anti-jaunissement écrite</li>
          <li>✓ Valorisation immobilière</li>
          <li>✓ ROI supérieur sur 10 ans</li>
        </ul>
      </div>
    </div>

    <h2>Cas d'Usage: Quand la Résine Aliphatique Est Indispensable</h2>
    
    <h3>1. Contours de Piscine</h3>
    <p>L'exposition constante au chlore + UV est le cocktail parfait pour détruire une résine aromatique. Avec Resistone, vos plages de piscine en Blanc de Carrare restent immaculées.</p>

    <h3>2. Terrasses Plein Sud</h3>
    <p>Une terrasse orientée sud au Maroc reçoit jusqu'à 3000 heures d'ensoleillement par an. Seule une résine aliphatique peut garantir la pérennité.</p>

    <h3>3. Projets Architecturaux Haut de Gamme</h3>
    <p>Les architectes spécifient Resistone dans leurs CCTP car ils savent que la couleur restera stable pendant toute la durée de vie du projet.</p>

    <h2>Comment Vérifier la Qualité de la Résine</h2>
    
    <div class="bg-blue-50 border-l-4 border-blue-600 p-6 my-8 rounded-r-lg">
      <h4 class="text-blue-900 mb-3 text-lg font-semibold">🔍 Questions à Poser à Votre Installateur</h4>
      <ol class="text-blue-800 space-y-2 list-decimal list-inside">
        <li>Quelle est la référence exacte de la résine utilisée?</li>
        <li>Est-elle 100% aliphatique ou un mélange?</li>
        <li>Avez-vous des photos de chantiers de plus de 5 ans?</li>
        <li>Quelle garantie écrite sur le non-jaunissement?</li>
        <li>Pouvez-vous fournir la fiche technique du fabricant?</li>
      </ol>
    </div>

    <h2>Conclusion: L'Investissement qui Dure</h2>
    <p>La différence entre une résine aromatique et aliphatique peut sembler minime au départ. Mais sur 10 ans, c'est la différence entre:</p>
    <ul>
      <li>Un sol qui vieillit mal et nécessite des réfections coûteuses</li>
      <li>Un investissement qui valorise votre propriété et traverse les décennies</li>
    </ul>

    <p class="text-lg font-medium mt-6">Chez Resistone, nous n'utilisons que du RESI BIND PU AL 2K, certifié 100% aliphatique. C'est notre engagement de transparence et de qualité envers vous.</p>
  `,
  author: {
    name: 'Dr. Hassan Benali',
    title: 'Ingénieur Chimiste, Expert Résines Polymères',
    avatar: 'professional engineer',
    bio: '15 ans d\'expérience dans la formulation de revêtements haute performance. Diplômé de l\'École Mohammadia d\'Ingénieurs.'
  },
  publishedAt: '2025-11-01',
  updatedAt: '2025-11-05',
  readTime: 8,
  category: 'Technologie',
  tags: ['résine', 'anti-jaunissement', 'chimie', 'durabilité'],
  views: 2847,
  imageQuery: 'chemical laboratory research',
  relatedPosts: [
    {
      id: '2',
      title: '10 Erreurs à Éviter Lors de l\'Installation d\'un Sol Drainant',
      slug: '10-erreurs-installation-sol-drainant',
      imageQuery: 'construction installation outdoor'
    },
    {
      id: '3',
      title: 'Sol Drainant Autour de Piscine: 5 Avantages Méconnus',
      slug: 'sol-drainant-piscine-avantages',
      imageQuery: 'luxury swimming pool deck'
    }
  ]
};

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const [copied, setCopied] = useState(false);
  const post = mockPost; // En production: query WordPress via GraphQL

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleShare = (platform: string) => {
    const url = `https://resistone.com/blog/${post.slug}`;
    const text = post.title;

    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`
    };

    if (platform === 'copy') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url)
          .then(() => {
            setCopied(true);
            toast.success('Lien copié dans le presse-papier! 📋');
            setTimeout(() => setCopied(false), 2000);
          })
          .catch(() => {
            toast.error('Impossible de copier le lien', {
              description: 'Essayez de copier manuellement l\'URL depuis la barre d\'adresse'
            });
          });
      } else {
        toast.error('Fonctionnalité non disponible', {
          description: 'Votre navigateur ne supporte pas la copie automatique'
        });
      }
    } else {
      window.open(urls[platform as keyof typeof urls], '_blank', 'width=600,height=400');
    }
  };

  // SEO Schema JSON-LD
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": `https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1200&q=80`,
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt,
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "jobTitle": post.author.title
    },
    "publisher": {
      "@type": "Organization",
      "name": "Resistone",
      "logo": {
        "@type": "ImageObject",
        "url": "https://resistone.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://resistone.com/blog/${post.slug}`
    },
    "keywords": post.tags.join(', '),
    "articleSection": post.category,
    "wordCount": post.content.split(' ').length
  };

  return (
    <>
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb */}
      <nav className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200 py-4 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm">
            <button 
              onClick={() => onNavigate('home')} 
              className="text-slate-600 hover:text-blue-600 transition-colors"
            >
              Accueil
            </button>
            <span className="text-slate-400">/</span>
            <button 
              onClick={() => onNavigate('blog')} 
              className="text-slate-600 hover:text-blue-600 transition-colors"
            >
              Blog
            </button>
            <span className="text-slate-400">/</span>
            <span className="text-blue-600">{post.category}</span>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <article className="py-12 md:py-16 px-4 md:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              variant="ghost"
              onClick={() => onNavigate('blog')}
              className="mb-8 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Retour au blog
            </Button>

            <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0 px-4 py-1.5">
              {post.category}
            </Badge>

            <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl leading-tight">{post.title}</h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 pb-8 border-b-2 border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                  {post.author.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{post.author.name}</div>
                  <div className="text-sm text-slate-600">{post.author.title}</div>
                </div>
              </div>
              
              <Separator orientation="vertical" className="h-14 hidden md:block" />
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>{formatDate(post.publishedAt)}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>{post.readTime} min de lecture</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span>{post.views.toLocaleString()} vues</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="my-12 rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src={`https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1200&q=80`}
              alt={post.title}
              className="w-full aspect-video object-cover"
            />
          </motion.div>

          {/* Share Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 mb-12 p-6 bg-slate-50 rounded-xl border border-slate-200"
          >
            <span className="text-sm font-medium text-slate-700 mr-2">Partager cet article:</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare('facebook')}
              className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600"
            >
              <Facebook className="w-4 h-4 mr-2" />
              Facebook
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare('linkedin')}
              className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare('twitter')}
              className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600"
            >
              <Twitter className="w-4 h-4 mr-2" />
              Twitter
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare('copy')}
              className={`hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600 ${copied ? 'bg-green-50 text-green-600 border-green-600' : ''}`}
            >
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? 'Copié!' : 'Copier le lien'}
            </Button>
          </motion.div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="prose prose-lg prose-slate max-w-none
              prose-headings:scroll-mt-28
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:font-bold prose-h2:text-slate-900
              prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:font-semibold prose-h3:text-slate-800
              prose-h4:text-xl prose-h4:mt-6 prose-h4:mb-3 prose-h4:font-semibold
              prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-slate-900 prose-strong:font-semibold
              prose-ul:my-6 prose-ul:space-y-2
              prose-ol:my-6 prose-ol:space-y-2
              prose-li:text-slate-700 prose-li:leading-relaxed
              prose-img:rounded-xl prose-img:shadow-lg
              prose-table:shadow-sm
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* CTA Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="my-16"
          >
            <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 p-10 text-center shadow-xl">
              <div className="max-w-2xl mx-auto">
                <div className="inline-block p-3 bg-emerald-100 rounded-2xl mb-6">
                  <BookOpen className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-3xl mb-4 text-emerald-900">Besoin de Conseils pour Votre Projet?</h3>
                <p className="text-lg text-emerald-800 mb-8">
                  Nos experts sont à votre disposition pour répondre à toutes vos questions techniques et vous accompagner dans votre projet.
                </p>
                <Button 
                  onClick={() => onNavigate('contact')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Demander un Devis Gratuit
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Tags */}
          <div className="my-12">
            <h4 className="text-sm font-semibold text-slate-900 mb-4">Tags:</h4>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="outline"
                  className="px-4 py-2 bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors"
                >
                  <Tag className="w-3 h-3 mr-2" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Author Bio */}
          <Card className="p-8 bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-slate-200 my-12">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl shadow-xl flex-shrink-0">
                {post.author.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h4 className="text-2xl mb-2">{post.author.name}</h4>
                <p className="text-sm text-blue-600 mb-4">{post.author.title}</p>
                <p className="text-slate-700">{post.author.bio}</p>
              </div>
            </div>
          </Card>
        </div>
      </article>

      {/* Related Posts */}
      {post.relatedPosts && post.relatedPosts.length > 0 && (
        <section className="py-16 px-4 md:px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl mb-3">Articles Similaires</h2>
              <p className="text-lg text-slate-600">Découvrez d'autres contenus qui pourraient vous intéresser</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {post.relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => onNavigate('blog-post', relatedPost.slug)}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
                    <div className="relative h-56 overflow-hidden">
                      <ImageWithFallback
                        src={`https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80`}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
                        {relatedPost.title}
                      </h3>
                      <Button variant="ghost" className="group-hover:text-blue-600 p-0">
                        Lire l'article
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
