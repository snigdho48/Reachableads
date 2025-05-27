// Performance monitoring utility for SEO optimization
// This file provides comprehensive performance tracking and optimization

export class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.observers = {};
    this.thresholds = {
      LCP: { good: 2500, poor: 4000 },
      FID: { good: 100, poor: 300 },
      CLS: { good: 0.1, poor: 0.25 },
      FCP: { good: 1800, poor: 3000 },
      TTFB: { good: 800, poor: 1800 }
    };
  }

  // Initialize all performance monitoring
  init() {
    this.initWebVitals();
    this.initResourceTiming();
    this.initNavigationTiming();
    this.initLongTaskObserver();
    this.initElementTiming();
  }

  // Core Web Vitals monitoring
  async initWebVitals() {
    try {
      const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');
      
      getCLS(this.handleMetric.bind(this));
      getFID(this.handleMetric.bind(this));
      getFCP(this.handleMetric.bind(this));
      getLCP(this.handleMetric.bind(this));
      getTTFB(this.handleMetric.bind(this));
    } catch (error) {
      console.warn('Web Vitals library not available:', error);
    }
  }

  // Handle metric reporting
  handleMetric(metric) {
    this.metrics[metric.name] = metric;
    
    // Send to analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'web_vitals', {
        event_category: 'Web Vitals',
        event_label: metric.name,
        value: Math.round(metric.value),
        non_interaction: true
      });
    }

    // Performance budget alerts
    this.checkPerformanceBudget(metric);
  }

  // Check against performance budgets
  checkPerformanceBudget(metric) {
    const threshold = this.thresholds[metric.name];
    if (!threshold) return;

    let status = 'good';
    if (metric.value > threshold.poor) {
      status = 'poor';
    } else if (metric.value > threshold.good) {
      status = 'needs-improvement';
    }

    // Log performance issues in development
    if (process.env.NODE_ENV === 'development' && status !== 'good') {
      console.warn(`Performance Alert: ${metric.name} is ${status} (${metric.value})`);
    }

    // Send budget alerts to analytics
    if (status === 'poor' && typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'performance_budget_exceeded', {
        event_category: 'Performance',
        event_label: metric.name,
        value: Math.round(metric.value)
      });
    }
  }

  // Monitor resource loading
  initResourceTiming() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          // Track slow loading resources
          if (entry.duration > 1000) {
            console.warn(`Slow resource: ${entry.name} took ${entry.duration}ms`);
            
            if (typeof window !== 'undefined' && window.gtag) {
              window.gtag('event', 'slow_resource', {
                event_category: 'Performance',
                event_label: entry.name,
                value: Math.round(entry.duration)
              });
            }
          }
        });
      });
      
      observer.observe({ entryTypes: ['resource'] });
      this.observers.resource = observer;
    }
  }

  // Monitor navigation timing
  initNavigationTiming() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          // Calculate custom metrics
          const metrics = {
            dns: entry.domainLookupEnd - entry.domainLookupStart,
            tcp: entry.connectEnd - entry.connectStart,
            ssl: entry.connectEnd - entry.secureConnectionStart,
            ttfb: entry.responseStart - entry.requestStart,
            download: entry.responseEnd - entry.responseStart,
            domProcessing: entry.domContentLoadedEventStart - entry.responseEnd,
            onload: entry.loadEventEnd - entry.loadEventStart
          };

          // Send navigation metrics
          Object.entries(metrics).forEach(([name, value]) => {
            if (value > 0 && typeof window !== 'undefined' && window.gtag) {
              window.gtag('event', 'navigation_timing', {
                event_category: 'Performance',
                event_label: name,
                value: Math.round(value)
              });
            }
          });
        });
      });
      
      observer.observe({ entryTypes: ['navigation'] });
      this.observers.navigation = observer;
    }
  }

  // Monitor long tasks that block the main thread
  initLongTaskObserver() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          console.warn(`Long task detected: ${entry.duration}ms`);
          
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'long_task', {
              event_category: 'Performance',
              event_label: 'main_thread_blocking',
              value: Math.round(entry.duration)
            });
          }
        });
      });
      
      try {
        observer.observe({ entryTypes: ['longtask'] });
        this.observers.longtask = observer;
      } catch (error) {
        console.warn('Long task observer not supported');
      }
    }
  }

  // Monitor element timing for key elements
  initElementTiming() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'element_timing', {
              event_category: 'Performance',
              event_label: entry.identifier,
              value: Math.round(entry.renderTime || entry.loadTime)
            });
          }
        });
      });
      
      try {
        observer.observe({ entryTypes: ['element'] });
        this.observers.element = observer;
      } catch (error) {
        console.warn('Element timing observer not supported');
      }
    }
  }

  // Get current performance metrics
  getMetrics() {
    return this.metrics;
  }

  // Disconnect all observers
  disconnect() {
    Object.values(this.observers).forEach(observer => {
      if (observer && observer.disconnect) {
        observer.disconnect();
      }
    });
  }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Auto-initialize in browser environment
if (typeof window !== 'undefined') {
  // Wait for page load to avoid affecting initial performance
  window.addEventListener('load', () => {
    setTimeout(() => performanceMonitor.init(), 1000);
  });
}
