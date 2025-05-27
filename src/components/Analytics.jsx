import { useEffect } from 'react';

// Google Analytics 4 implementation
const Analytics = ({ trackingId }) => {
  useEffect(() => {
    if (!trackingId) return;

    // Load Google Analytics script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;

    gtag('js', new Date());
    gtag('config', trackingId, {
      page_title: document.title,
      page_location: window.location.href,
      send_page_view: true
    });

    // Track Core Web Vitals
    const trackWebVitals = async () => {
      const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');
      
      getCLS((metric) => {
        gtag('event', 'web_vitals', {
          event_category: 'Web Vitals',
          event_label: metric.name,
          value: Math.round(metric.value * 1000),
          non_interaction: true
        });
      });

      getFID((metric) => {
        gtag('event', 'web_vitals', {
          event_category: 'Web Vitals',
          event_label: metric.name,
          value: Math.round(metric.value),
          non_interaction: true
        });
      });

      getFCP((metric) => {
        gtag('event', 'web_vitals', {
          event_category: 'Web Vitals',
          event_label: metric.name,
          value: Math.round(metric.value),
          non_interaction: true
        });
      });

      getLCP((metric) => {
        gtag('event', 'web_vitals', {
          event_category: 'Web Vitals',
          event_label: metric.name,
          value: Math.round(metric.value),
          non_interaction: true
        });
      });

      getTTFB((metric) => {
        gtag('event', 'web_vitals', {
          event_category: 'Web Vitals',
          event_label: metric.name,
          value: Math.round(metric.value),
          non_interaction: true
        });
      });
    };

    trackWebVitals();

    return () => {
      // Cleanup
      const existingScript = document.querySelector(`script[src*="${trackingId}"]`);
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, [trackingId]);

  return null;
};

// Custom event tracking functions
export const trackEvent = (eventName, parameters = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

export const trackPageView = (page_title, page_location) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', window.GA_TRACKING_ID, {
      page_title,
      page_location,
    });
  }
};

export const trackFormSubmission = (formName) => {
  trackEvent('form_submit', {
    event_category: 'Form',
    event_label: formName,
    value: 1
  });
};

export const trackButtonClick = (buttonName, section) => {
  trackEvent('button_click', {
    event_category: 'Button',
    event_label: buttonName,
    section: section
  });
};

export default Analytics;
