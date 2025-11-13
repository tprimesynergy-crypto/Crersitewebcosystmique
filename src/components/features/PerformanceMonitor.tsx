import { useEffect } from 'react';

/**
 * 🚀 PerformanceMonitor - Surveillance des Core Web Vitals
 * 
 * Ce composant surveille et rapporte les métriques de performance clés :
 * - LCP (Largest Contentful Paint) - Vitesse de chargement
 * - FID (First Input Delay) - Interactivité
 * - CLS (Cumulative Layout Shift) - Stabilité visuelle
 * - INP (Interaction to Next Paint) - Nouvelle métrique Google 2024
 * - TTFB (Time to First Byte) - Temps de réponse serveur
 * 
 * 🎯 Objectifs pour Resistone :
 * - LCP < 2.5s (Bon) | < 4s (À améliorer) | > 4s (Mauvais)
 * - FID < 100ms (Bon) | < 300ms (À améliorer) | > 300ms (Mauvais)
 * - CLS < 0.1 (Bon) | < 0.25 (À améliorer) | > 0.25 (Mauvais)
 * - INP < 200ms (Bon) | < 500ms (À améliorer) | > 500ms (Mauvais)
 */

interface WebVitalsMetric {
  name: 'CLS' | 'FCP' | 'FID' | 'INP' | 'LCP' | 'TTFB';
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
}

interface PerformanceMonitorProps {
  /** Activer le reporting en console (dev only) */
  debug?: boolean;
  /** Callback pour envoyer les métriques à Analytics */
  onMetric?: (metric: WebVitalsMetric) => void;
  /** Envoyer automatiquement à Google Analytics */
  sendToGA?: boolean;
}

export function PerformanceMonitor({ 
  debug = process.env.NODE_ENV === 'development',
  onMetric,
  sendToGA = false 
}: PerformanceMonitorProps = {}) {
  
  useEffect(() => {
    // Vérifier si l'API Performance est disponible
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
      if (debug) console.warn('⚠️ PerformanceObserver API not supported');
      return;
    }

    /**
     * Handler pour traiter les métriques Web Vitals
     */
    const handleMetric = (metric: WebVitalsMetric) => {
      // Log en console (dev mode)
      if (debug) {
        const emoji = metric.rating === 'good' ? '✅' : metric.rating === 'needs-improvement' ? '⚠️' : '❌';
        console.log(`${emoji} ${metric.name}:`, {
          value: `${Math.round(metric.value)}${metric.name === 'CLS' ? '' : 'ms'}`,
          rating: metric.rating,
          id: metric.id
        });
      }

      // Callback personnalisé
      if (onMetric) {
        onMetric(metric);
      }

      // Envoyer à Google Analytics 4
      if (sendToGA && typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', metric.name, {
          value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
          metric_id: metric.id,
          metric_value: metric.value,
          metric_delta: metric.delta,
          metric_rating: metric.rating,
        });
      }
    };

    /**
     * Calculer le rating basé sur les seuils Google
     */
    const getRating = (name: string, value: number): 'good' | 'needs-improvement' | 'poor' => {
      const thresholds = {
        LCP: [2500, 4000],
        FID: [100, 300],
        CLS: [0.1, 0.25],
        INP: [200, 500],
        FCP: [1800, 3000],
        TTFB: [800, 1800]
      };

      const [good, poor] = thresholds[name as keyof typeof thresholds] || [0, 0];
      
      if (value <= good) return 'good';
      if (value <= poor) return 'needs-improvement';
      return 'poor';
    };

    // 📊 OBSERVATEURS DE PERFORMANCE

    // 1. LCP - Largest Contentful Paint
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        
        handleMetric({
          name: 'LCP',
          value: lastEntry.renderTime || lastEntry.loadTime,
          rating: getRating('LCP', lastEntry.renderTime || lastEntry.loadTime),
          delta: lastEntry.renderTime || lastEntry.loadTime,
          id: `v3-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
        });
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) {
      if (debug) console.warn('LCP observation failed:', e);
    }

    // 2. FID - First Input Delay
    try {
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          handleMetric({
            name: 'FID',
            value: entry.processingStart - entry.startTime,
            rating: getRating('FID', entry.processingStart - entry.startTime),
            delta: entry.processingStart - entry.startTime,
            id: `v3-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
          });
        });
      });
      fidObserver.observe({ type: 'first-input', buffered: true });
    } catch (e) {
      if (debug) console.warn('FID observation failed:', e);
    }

    // 3. CLS - Cumulative Layout Shift
    try {
      let clsValue = 0;
      let clsEntries: any[] = [];

      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            clsEntries.push(entry);
          }
        });

        handleMetric({
          name: 'CLS',
          value: clsValue,
          rating: getRating('CLS', clsValue),
          delta: clsValue,
          id: `v3-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
        });
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch (e) {
      if (debug) console.warn('CLS observation failed:', e);
    }

    // 4. INP - Interaction to Next Paint (Nouvelle métrique 2024)
    try {
      const inpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          handleMetric({
            name: 'INP',
            value: entry.duration,
            rating: getRating('INP', entry.duration),
            delta: entry.duration,
            id: `v3-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
          });
        });
      });
      inpObserver.observe({ type: 'event', buffered: true, durationThreshold: 16 });
    } catch (e) {
      if (debug) console.warn('INP observation failed:', e);
    }

    // 5. FCP - First Contentful Paint
    try {
      const fcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          handleMetric({
            name: 'FCP',
            value: entry.startTime,
            rating: getRating('FCP', entry.startTime),
            delta: entry.startTime,
            id: `v3-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
          });
        });
      });
      fcpObserver.observe({ type: 'paint', buffered: true });
    } catch (e) {
      if (debug) console.warn('FCP observation failed:', e);
    }

    // 6. TTFB - Time to First Byte
    try {
      const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigationEntry) {
        const ttfb = navigationEntry.responseStart - navigationEntry.requestStart;
        handleMetric({
          name: 'TTFB',
          value: ttfb,
          rating: getRating('TTFB', ttfb),
          delta: ttfb,
          id: `v3-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
        });
      }
    } catch (e) {
      if (debug) console.warn('TTFB measurement failed:', e);
    }

    // 📱 DÉTECTION DU TYPE D'APPAREIL
    if (debug) {
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      
      console.log('📱 Device Info:', {
        type: isMobile ? 'Mobile' : 'Desktop',
        screen: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        connection: connection ? {
          effectiveType: connection.effectiveType,
          downlink: connection.downlink,
          rtt: connection.rtt,
          saveData: connection.saveData
        } : 'Unknown'
      });
    }

  }, [debug, onMetric, sendToGA]);

  return null; // Ce composant n'affiche rien
}

/**
 * 🎯 Hook personnalisé pour utiliser les métriques
 */
export function useWebVitals(callback: (metric: WebVitalsMetric) => void) {
  useEffect(() => {
    // Importer dynamiquement la bibliothèque web-vitals si disponible
    import('web-vitals').then(({ onCLS, onLCP, onINP, onFCP, onTTFB }) => {
      onCLS(callback as any);
      onLCP(callback as any);
      onINP(callback as any);
      onFCP(callback as any);
      onTTFB(callback as any);
    }).catch(() => {
      console.warn('web-vitals library not available, using fallback');
    });
  }, [callback]);
}

/**
 * 🛠️ HELPER: Générer un rapport de performance
 */
export function generatePerformanceReport(): string {
  if (typeof window === 'undefined') return 'Performance API not available';

  const entries = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  
  return `
🚀 RESISTONE - RAPPORT DE PERFORMANCE

📊 Navigation Timing:
   - DNS Lookup: ${Math.round(entries.domainLookupEnd - entries.domainLookupStart)}ms
   - TCP Connection: ${Math.round(entries.connectEnd - entries.connectStart)}ms
   - TTFB: ${Math.round(entries.responseStart - entries.requestStart)}ms
   - Download: ${Math.round(entries.responseEnd - entries.responseStart)}ms
   - DOM Processing: ${Math.round(entries.domComplete - (entries.domContentLoadedEventStart || entries.domInteractive))}ms
   - Total Load Time: ${Math.round(entries.loadEventEnd - entries.fetchStart)}ms

🎨 Paint Timing:
   ${performance.getEntriesByType('paint').map((p: PerformanceEntry) => 
     `- ${p.name}: ${Math.round(p.startTime)}ms`
   ).join('\n   ')}

📦 Resource Count:
   - Total Resources: ${performance.getEntriesByType('resource').length}
   - Images: ${performance.getEntriesByType('resource').filter(r => (r as PerformanceResourceTiming).initiatorType === 'img').length}
   - Scripts: ${performance.getEntriesByType('resource').filter(r => (r as PerformanceResourceTiming).initiatorType === 'script').length}
   - CSS: ${performance.getEntriesByType('resource').filter(r => (r as PerformanceResourceTiming).initiatorType === 'link').length}

💾 Memory (if available):
   ${(performance as any).memory ? `
   - Used: ${Math.round((performance as any).memory.usedJSHeapSize / 1048576)}MB
   - Total: ${Math.round((performance as any).memory.totalJSHeapSize / 1048576)}MB
   - Limit: ${Math.round((performance as any).memory.jsHeapSizeLimit / 1048576)}MB
   ` : 'Not available'}
`;
}
