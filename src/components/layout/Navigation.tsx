import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Calculator } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../features/figma/ImageWithFallback';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string, slug?: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [proDropdownOpen, setProDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'particuliers', label: 'Particuliers' },
    { 
      id: 'professionnels', 
      label: 'Professionnels',
      dropdown: [
        { id: 'professionnels', label: 'Vue d\'ensemble' },
        { id: 'professionnels#architectes', label: 'Architectes & Paysagistes' },
        { id: 'professionnels#installateurs', label: 'Installateurs' },
        { id: 'professionnels#revendeurs', label: 'Revendeurs' }
      ]
    },
    { id: 'blog', label: 'Blog' },
    { id: 'about', label: 'Qui Sommes-Nous' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setProDropdownOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <ImageWithFallback 
              src="https://packity.ma/wp-content/uploads/2025/11/logo-resistone1.png" 
              alt="Resistone Logo" 
              className="h-8 sm:h-10 md:h-12 w-auto" 
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                {item.dropdown ? (
                  <div
                    onMouseEnter={() => setProDropdownOpen(true)}
                    onMouseLeave={() => setProDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavigate(item.id)}
                      className={`flex items-center gap-1 text-sm xl:text-base transition-colors ${
                        currentPage === item.id
                          ? 'text-blue-600'
                          : 'text-slate-700 hover:text-blue-600'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                    </button>
                    
                    <AnimatePresence>
                      {proDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-slate-200 py-2"
                        >
                          {item.dropdown.map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => handleNavigate(subItem.id)}
                              className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition-colors"
                            >
                              {subItem.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className={`text-sm xl:text-base transition-colors ${
                      currentPage === item.id
                        ? 'text-blue-600'
                        : 'text-slate-700 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}

            <Button
              onClick={() => handleNavigate('calculator')}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-sm"
            >
              <Calculator className="mr-2 w-3.5 h-3.5" />
              Calculateur
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-slate-200"
            >
              <div className="flex flex-col gap-1.5 sm:gap-2">
                {navItems.map((item) => (
                  <div key={item.id}>
                    <button
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base transition-colors ${
                        currentPage === item.id
                          ? 'bg-blue-100 text-blue-600'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.label}
                    </button>
                    
                    {item.dropdown && (
                      <div className="ml-3 sm:ml-4 mt-1 space-y-1">
                        {item.dropdown.slice(1).map((subItem) => (
                          <button
                            key={subItem.id}
                            onClick={() => handleNavigate(subItem.id)}
                            className="w-full text-left px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg hover:bg-slate-100 text-slate-600"
                          >
                            {subItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                
                <Button
                  onClick={() => handleNavigate('calculator')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 mt-2 text-sm sm:text-base"
                >
                  <Calculator className="mr-2 w-4 h-4" />
                  Calculateur
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
