import { Hero } from '../components/features/Hero';
import { AudienceSelector } from '../components/features/AudienceSelector';
import { ProductPillars } from '../components/features/ProductPillars';
import { ApplicationsShowcase } from '../components/features/ApplicationsShowcase';
import { ProductCards } from '../components/features/ProductCards';
import { SocialProof } from '../components/features/SocialProof';
import { TechnologySection } from '../components/features/TechnologySection';
import { ContactSection } from '../components/features/ContactSection';
import { ProjectsGallery } from '../components/features/ProjectsGallery';
import { PhotoMosaic } from '../components/features/PhotoMosaic';
import { BeforeAfterGallery } from '../components/features/BeforeAfterGallery';
import { Button } from '../components/ui/button';
import { ArrowRight, Calculator } from 'lucide-react';
import { Card } from '../components/ui/card';
import { motion } from 'framer-motion';

interface HomePageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <AudienceSelector 
        onSelectType={(type) => {
          if (type === 'b2c') {
            onNavigate('particuliers');
          } else {
            onNavigate('professionnels');
          }
        }} 
        currentType={null} 
      />
      <ProductPillars userType={null} />
      <ApplicationsShowcase userType={null} onNavigate={onNavigate} />
      <ProductCards onNavigate={onNavigate} />
      <PhotoMosaic onNavigate={onNavigate} />
      <ProjectsGallery onNavigate={onNavigate} />
      <BeforeAfterGallery onNavigate={onNavigate} />
      <SocialProof />
      <TechnologySection />
      
      {/* Calculator CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 bg-white/80 backdrop-blur-sm border-2 border-emerald-200">
              <div className="w-20 h-20 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Calculator className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="mb-4">Calculez Vos Besoins en Matériaux</h2>
              <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                Notre calculateur intelligent vous indique précisément les quantités de primaire, silice, 
                liant et granulats nécessaires pour votre projet.
              </p>
              
              <Button 
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 px-12"
                onClick={() => onNavigate('calculator')}
              >
                Accéder au Calculateur
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
