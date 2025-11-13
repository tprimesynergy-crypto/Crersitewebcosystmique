import { useEffect } from 'react';

/**
 * ♿ AccessibilityChecker - Vérificateur d'accessibilité WCAG 2.1 AA
 * 
 * Ce composant vérifie et rapporte les problèmes d'accessibilité :
 * - Alt text manquants sur les images
 * - Contraste des couleurs insuffisant
 * - Hiérarchie des titres incorrecte
 * - Liens sans texte descriptif
 * - Formulaires sans labels
 * - Focus keyboard navigation
 * 
 * 🎯 Standard : WCAG 2.1 Level AA
 * - Contraste minimum : 4.5:1 pour texte normal, 3:1 pour large texte
 * - Tous les éléments interactifs doivent être accessibles au clavier
 * - Tous les contenus non-texte doivent avoir des alternatives textuelles
 */

interface AccessibilityIssue {
  type: 'error' | 'warning' | 'info';
  category: 'images' | 'contrast' | 'headings' | 'links' | 'forms' | 'keyboard' | 'aria';
  message: string;
  element?: HTMLElement;
  wcagCriterion?: string;
}

interface AccessibilityCheckerProps {
  /** Activer les vérifications en mode dev */
  enabled?: boolean;
  /** Afficher les résultats en console */
  logToConsole?: boolean;
  /** Callback avec les problèmes détectés */
  onIssuesFound?: (issues: AccessibilityIssue[]) => void;
  /** Afficher une overlay visuelle des problèmes */
  visualDebug?: boolean;
}

export function AccessibilityChecker({
  enabled = process.env.NODE_ENV === 'development',
  logToConsole = true,
  onIssuesFound,
  visualDebug = false
}: AccessibilityCheckerProps = {}) {

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const issues: AccessibilityIssue[] = [];

    // ========================================
    // 1️⃣ VÉRIFICATION DES IMAGES
    // ========================================
    const checkImages = () => {
      const images = document.querySelectorAll('img');
      let count = 0;

      images.forEach((img) => {
        // Vérifier alt text
        if (!img.hasAttribute('alt')) {
          issues.push({
            type: 'error',
            category: 'images',
            message: `Image sans attribut alt: ${img.src}`,
            element: img,
            wcagCriterion: '1.1.1 Non-text Content (Level A)'
          });
          count++;
          
          if (visualDebug) {
            img.style.outline = '3px solid red';
            img.title = '❌ Missing alt attribute';
          }
        } else if (img.alt === '') {
          // Alt vide est OK pour images décoratives, mais vérifier si c'est intentionnel
          if (visualDebug) {
            img.style.outline = '2px dashed orange';
            img.title = '⚠️ Empty alt (decorative image?)';
          }
        }

        // Vérifier que l'image n'est pas trop lourde (> 500KB)
        if (img.complete && img.naturalWidth > 0) {
          fetch(img.src, { method: 'HEAD' })
            .then(response => {
              const size = parseInt(response.headers.get('content-length') || '0');
              if (size > 500000) { // 500KB
                issues.push({
                  type: 'warning',
                  category: 'images',
                  message: `Image lourde détectée (${Math.round(size / 1024)}KB): ${img.src}`,
                  element: img
                });
              }
            })
            .catch(() => {});
        }
      });

      return count;
    };

    // ========================================
    // 2️⃣ VÉRIFICATION DU CONTRASTE
    // ========================================
    const checkContrast = () => {
      const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a, button, label');
      let count = 0;

      textElements.forEach((el) => {
        const styles = window.getComputedStyle(el);
        const bgColor = styles.backgroundColor;
        const textColor = styles.color;
        const fontSize = parseFloat(styles.fontSize);

        // Calculer le ratio de contraste
        const ratio = calculateContrastRatio(textColor, bgColor);
        
        // WCAG AA: 4.5:1 pour texte normal, 3:1 pour texte large (>18pt ou >14pt bold)
        const isLargeText = fontSize >= 18 || (fontSize >= 14 && styles.fontWeight === 'bold');
        const minRatio = isLargeText ? 3 : 4.5;

        if (ratio < minRatio && ratio > 0) {
          issues.push({
            type: 'error',
            category: 'contrast',
            message: `Contraste insuffisant (${ratio.toFixed(2)}:1, requis: ${minRatio}:1) - ${el.tagName}`,
            element: el as HTMLElement,
            wcagCriterion: '1.4.3 Contrast (Minimum) (Level AA)'
          });
          count++;

          if (visualDebug) {
            (el as HTMLElement).style.outline = '2px solid orange';
          }
        }
      });

      return count;
    };

    // ========================================
    // 3️⃣ VÉRIFICATION DE LA HIÉRARCHIE DES TITRES
    // ========================================
    const checkHeadings = () => {
      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      let count = 0;

      // Vérifier qu'il n'y a qu'un seul H1
      const h1Count = document.querySelectorAll('h1').length;
      if (h1Count === 0) {
        issues.push({
          type: 'error',
          category: 'headings',
          message: 'Aucun H1 trouvé sur la page',
          wcagCriterion: '1.3.1 Info and Relationships (Level A)'
        });
        count++;
      } else if (h1Count > 1) {
        issues.push({
          type: 'warning',
          category: 'headings',
          message: `Plusieurs H1 détectés (${h1Count}) - Il devrait n'y en avoir qu'un seul`,
          wcagCriterion: '1.3.1 Info and Relationships (Level A)'
        });
        count++;
      }

      // Vérifier la hiérarchie (pas de saut de niveau)
      let previousLevel = 0;
      headings.forEach((heading) => {
        const level = parseInt(heading.tagName.charAt(1));
        
        if (previousLevel > 0 && level > previousLevel + 1) {
          issues.push({
            type: 'warning',
            category: 'headings',
            message: `Saut de niveau de titre détecté : ${heading.tagName} après H${previousLevel}`,
            element: heading as HTMLElement,
            wcagCriterion: '1.3.1 Info and Relationships (Level A)'
          });
          count++;

          if (visualDebug) {
            (heading as HTMLElement).style.outline = '2px dashed purple';
          }
        }
        previousLevel = level;
      });

      return count;
    };

    // ========================================
    // 4️⃣ VÉRIFICATION DES LIENS
    // ========================================
    const checkLinks = () => {
      const links = document.querySelectorAll('a');
      let count = 0;

      links.forEach((link) => {
        // Liens sans texte ou avec texte générique
        const text = link.textContent?.trim() || '';
        const ariaLabel = link.getAttribute('aria-label');
        const title = link.getAttribute('title');

        if (!text && !ariaLabel && !title) {
          issues.push({
            type: 'error',
            category: 'links',
            message: `Lien sans texte descriptif: ${link.href}`,
            element: link,
            wcagCriterion: '2.4.4 Link Purpose (In Context) (Level A)'
          });
          count++;

          if (visualDebug) {
            link.style.outline = '3px solid red';
          }
        } else if (['cliquez ici', 'click here', 'lire plus', 'read more'].includes(text.toLowerCase())) {
          issues.push({
            type: 'warning',
            category: 'links',
            message: `Lien avec texte générique: "${text}"`,
            element: link,
            wcagCriterion: '2.4.4 Link Purpose (In Context) (Level A)'
          });
          count++;
        }

        // Vérifier target="_blank" sans rel="noopener noreferrer"
        if (link.target === '_blank' && !link.rel.includes('noopener')) {
          issues.push({
            type: 'warning',
            category: 'links',
            message: 'Lien target="_blank" sans rel="noopener noreferrer" (sécurité)',
            element: link
          });
        }
      });

      return count;
    };

    // ========================================
    // 5️⃣ VÉRIFICATION DES FORMULAIRES
    // ========================================
    const checkForms = () => {
      const inputs = document.querySelectorAll('input, select, textarea');
      let count = 0;

      inputs.forEach((input) => {
        const id = input.getAttribute('id');
        const ariaLabel = input.getAttribute('aria-label');
        const ariaLabelledby = input.getAttribute('aria-labelledby');
        const label = id ? document.querySelector(`label[for="${id}"]`) : null;
        const type = input.getAttribute('type');

        // Ignorer les inputs cachés
        if (type === 'hidden') return;

        if (!label && !ariaLabel && !ariaLabelledby) {
          issues.push({
            type: 'error',
            category: 'forms',
            message: `Champ de formulaire sans label: ${input.tagName} (type: ${type})`,
            element: input as HTMLElement,
            wcagCriterion: '3.3.2 Labels or Instructions (Level A)'
          });
          count++;

          if (visualDebug) {
            (input as HTMLElement).style.outline = '3px solid red';
          }
        }
      });

      return count;
    };

    // ========================================
    // 6️⃣ VÉRIFICATION DE LA NAVIGATION CLAVIER
    // ========================================
    const checkKeyboardAccess = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      let count = 0;

      interactiveElements.forEach((el) => {
        const tabindex = el.getAttribute('tabindex');
        
        // Éviter les tabindex positifs (mauvaise pratique)
        if (tabindex && parseInt(tabindex) > 0) {
          issues.push({
            type: 'warning',
            category: 'keyboard',
            message: `Tabindex positif détecté (${tabindex}) - Utiliser 0 ou -1`,
            element: el as HTMLElement,
            wcagCriterion: '2.4.3 Focus Order (Level A)'
          });
          count++;
        }
      });

      return count;
    };

    // ========================================
    // 7️⃣ VÉRIFICATION ARIA
    // ========================================
    const checkAria = () => {
      const ariaElements = document.querySelectorAll('[role], [aria-label], [aria-labelledby], [aria-describedby]');
      let count = 0;

      ariaElements.forEach((el) => {
        const role = el.getAttribute('role');
        
        // Vérifier les rôles ARIA valides
        const validRoles = [
          'alert', 'alertdialog', 'application', 'article', 'banner', 'button',
          'checkbox', 'complementary', 'contentinfo', 'dialog', 'directory',
          'document', 'form', 'grid', 'gridcell', 'group', 'heading', 'img',
          'link', 'list', 'listbox', 'listitem', 'log', 'main', 'marquee',
          'math', 'menu', 'menubar', 'menuitem', 'menuitemcheckbox', 'menuitemradio',
          'navigation', 'note', 'option', 'presentation', 'progressbar', 'radio',
          'radiogroup', 'region', 'row', 'rowgroup', 'rowheader', 'scrollbar',
          'search', 'separator', 'slider', 'spinbutton', 'status', 'tab',
          'tablist', 'tabpanel', 'textbox', 'timer', 'toolbar', 'tooltip', 'tree',
          'treegrid', 'treeitem'
        ];

        if (role && !validRoles.includes(role)) {
          issues.push({
            type: 'error',
            category: 'aria',
            message: `Rôle ARIA invalide: "${role}"`,
            element: el as HTMLElement,
            wcagCriterion: '4.1.2 Name, Role, Value (Level A)'
          });
          count++;
        }
      });

      return count;
    };

    // ========================================
    // 🔍 EXÉCUTER TOUTES LES VÉRIFICATIONS
    // ========================================
    const runChecks = () => {
      const stats = {
        images: checkImages(),
        contrast: checkContrast(),
        headings: checkHeadings(),
        links: checkLinks(),
        forms: checkForms(),
        keyboard: checkKeyboardAccess(),
        aria: checkAria()
      };

      // Rapport en console
      if (logToConsole && issues.length > 0) {
        console.group('♿ RESISTONE - RAPPORT D\'ACCESSIBILITÉ');
        
        console.log(`📊 Résumé: ${issues.length} problème(s) détecté(s)`);
        console.table(stats);
        
        issues.forEach((issue, index) => {
          const emoji = issue.type === 'error' ? '❌' : issue.type === 'warning' ? '⚠️' : 'ℹ️';
          console.group(`${emoji} [${issue.category.toUpperCase()}] ${issue.message}`);
          if (issue.wcagCriterion) console.log(`📖 WCAG: ${issue.wcagCriterion}`);
          if (issue.element) console.log('🎯 Élément:', issue.element);
          console.groupEnd();
        });
        
        console.groupEnd();
      }

      // Callback
      if (onIssuesFound && issues.length > 0) {
        onIssuesFound(issues);
      }

      return issues;
    };

    // Délai pour attendre le rendu complet
    const timer = setTimeout(runChecks, 1000);

    return () => clearTimeout(timer);
  }, [enabled, logToConsole, onIssuesFound, visualDebug]);

  return null;
}

// ========================================
// 🛠️ HELPERS
// ========================================

/**
 * Calculer le ratio de contraste entre deux couleurs
 * Retourne un ratio de 1:1 (pire) à 21:1 (meilleur)
 */
function calculateContrastRatio(color1: string, color2: string): number {
  const lum1 = getRelativeLuminance(color1);
  const lum2 = getRelativeLuminance(color2);
  
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Calculer la luminance relative d'une couleur
 */
function getRelativeLuminance(color: string): number {
  const rgb = parseColor(color);
  if (!rgb) return 0;
  
  const [r, g, b] = rgb.map(val => {
    const v = val / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Parser une couleur CSS en valeurs RGB
 */
function parseColor(color: string): [number, number, number] | null {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  
  return [r, g, b];
}

/**
 * 🎁 Export de la fonction de vérification manuelle
 */
export function checkAccessibility(): AccessibilityIssue[] {
  const checker = new (AccessibilityChecker as any)({ enabled: true, logToConsole: true });
  return checker.runChecks ? checker.runChecks() : [];
}
