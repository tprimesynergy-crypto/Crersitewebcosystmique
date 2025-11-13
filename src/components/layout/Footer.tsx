import { MapPin, Mail, Phone, Facebook, Instagram, Linkedin } from 'lucide-react';
// TODO: Replace with actual logo image path
const resistoneLogoWhite = 'https://packity.ma/wp-content/uploads/2025/11/logo-resistone1-1.png';

interface FooterProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white py-10 sm:py-12 md:py-16 px-3 sm:px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12 mb-8 sm:mb-10 md:mb-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img src={resistoneLogoWhite} alt="Resistone" className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto mb-3 sm:mb-4" />
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
              Le revêtement de sol drainant en résine qui garantit une beauté stable pendant des décennies.
            </p>
            <div className="flex gap-2 sm:gap-3">
              <a href="https://web.facebook.com/profile.php?id=61582925678717&locale=fr_FR" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
              </a>
              <a href="https://www.instagram.com/resis.tone/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
              </a>
              <a href="https://www.linkedin.com/company/109547472/admin/dashboard/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
              </a>
              <a href="https://pinterest.com/resistone" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://tiktok.com/@resistone" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg mb-3 sm:mb-4">Navigation</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('particuliers')} className="hover:text-white transition-colors">
                  Particuliers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('professionnels')} className="hover:text-white transition-colors">
                  Professionnels
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-white transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  Qui Sommes-Nous
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-white transition-colors">
                  Calculateur
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Professionnels */}
          <div>
            <h4 className="text-lg mb-4">Professionnels</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('professionnels#architectes')} className="hover:text-white transition-colors">
                  Architectes & Paysagistes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('professionnels#installateurs')} className="hover:text-white transition-colors">
                  Installateurs Certifiés
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('professionnels#revendeurs')} className="hover:text-white transition-colors">
                  Revendeurs & Distributeurs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('professionnels#architectes')} className="hover:text-white transition-colors">
                  Fiches Techniques
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <div>
                  402 Bd Zerktouni<br />
                  20040 Casablanca, Maroc
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:contact@resistone.ma" className="hover:text-white transition-colors">
                  contact@resistone.ma
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+212522000000" className="hover:text-white transition-colors">
                  +212 522 00 00 00
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <div>
              © {new Date().getFullYear()} Resistone by Prime Synergy Group PSG. Tous droits réservés.
            </div>
            <div className="flex gap-6">
              <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Mentions Légales</button>
              <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Politique de Confidentialité</button>
              <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">CGV</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
