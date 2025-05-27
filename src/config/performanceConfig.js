// Performance optimization utilities
export const performanceConfig = {
  // Image optimization settings
  images: {
    formats: ['webp', 'avif', 'jpg', 'png'],
    quality: 85,
    placeholder: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PC9zdmc+',
    loading: 'lazy',
    sizes: {
      mobile: '(max-width: 768px)',
      tablet: '(max-width: 1024px)',
      desktop: '(min-width: 1025px)'
    }
  },

  // Critical resources to preload
  preload: [
    { href: 'https://ext.same-assets.com', rel: 'preconnect' },
    { href: 'https://fonts.googleapis.com', rel: 'preconnect' },
    { href: 'https://www.google-analytics.com', rel: 'preconnect' }
  ],

  // Resource hints
  resourceHints: {
    dns: [
      'https://ext.same-assets.com',
      'https://www.google-analytics.com',
      'https://www.googletagmanager.com'
    ],
    preconnect: [
      'https://ext.same-assets.com'
    ]
  },

  // Lazy loading configuration
  lazyLoading: {
    threshold: 0.1,
    rootMargin: '50px',
    enableIntersectionObserver: true
  },

  // Web Vitals thresholds
  webVitals: {
    LCP: { good: 2500, poor: 4000 },
    FID: { good: 100, poor: 300 },
    CLS: { good: 0.1, poor: 0.25 },
    FCP: { good: 1800, poor: 3000 },
    TTFB: { good: 800, poor: 1800 }
  }
};

// Performance monitoring utilities
export const performanceUtils = {
  // Measure page load performance
  measurePageLoad: () => {
    if (typeof window !== 'undefined' && window.performance) {
      const navigation = performance.getEntriesByType('navigation')[0];
      return {
        loadTime: navigation.loadEventEnd - navigation.loadEventStart,
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        firstByte: navigation.responseStart - navigation.requestStart
      };
    }
    return null;
  },

  // Report performance metrics
  reportMetrics: (metrics, callback) => {
    if (typeof callback === 'function') {
      callback(metrics);
    }
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Performance Metrics:', metrics);
    }
  },

  // Optimize images
  getOptimizedImageUrl: (url, width, quality = 85) => {
    // This would typically integrate with an image optimization service
    // For now, return the original URL
    return url;
  },

  // Preload critical resources
  preloadResource: (href, as, type) => {
    if (typeof document !== 'undefined') {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = href;
      link.as = as;
      if (type) link.type = type;
      document.head.appendChild(link);
    }
  }
};

export default performanceConfig;
