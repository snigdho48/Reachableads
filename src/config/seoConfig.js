// SEO Configuration for Reachable Ads
export const seoConfig = {
  // Default meta information
  defaultTitle: "Reachable Ads - Premier Ad Network | DSP & SSP Solutions",
  titleTemplate: "%s | Reachable Ads",
  defaultDescription: "Reachable Ads offers cutting-edge programmatic advertising solutions with our DSP and SSP platforms. Maximize your ad revenue with brand-safe, targeted advertising across 23+ categories. Contact us today!",
  siteUrl: "https://reachableads.com",
  defaultImage: "https://ext.same-assets.com/3287740233/3861808789.png",
  
  // Organization information
  organization: {
    name: "Reachable Ads",
    url: "https://reachableads.com",
    logo: "https://ext.same-assets.com/3287740233/3861808789.png",
    foundingDate: "2020",
    email: "info@reachableads.com",
    phone: "+1-555-REACH-ADS",
    socialProfiles: [
      "https://twitter.com/reachableads",
      "https://linkedin.com/company/reachableads"
    ]
  },

  // Page-specific SEO configurations
  pages: {
    home: {
      title: "Reachable Ads - Premier Ad Network | DSP & SSP Solutions",
      description: "Reachable Ads offers cutting-edge programmatic advertising solutions with our DSP and SSP platforms. Maximize your ad revenue with brand-safe, targeted advertising.",
      keywords: "ad network, DSP, SSP, programmatic advertising, digital advertising, ad exchange, brand safety, HTML5 banners, CPM, CPC, CTR, ad revenue optimization",
      path: "/"
    },
    products: {
      title: "DSP & SSP Solutions - Programmatic Advertising Platforms",
      description: "Explore our powerful DSP and SSP solutions designed for advertisers and publishers. Advanced targeting, real-time bidding, and maximum revenue optimization.",
      keywords: "DSP, SSP, demand side platform, supply side platform, programmatic advertising, real-time bidding, ad exchange",
      path: "#products"
    },
    features: {
      title: "Advanced Ad Technology Features - Reachable Ads",
      description: "Discover our cutting-edge ad technology features including AI-powered targeting, brand safety controls, frequency capping, and comprehensive analytics.",
      keywords: "ad technology, AI targeting, brand safety, frequency capping, ad analytics, programmatic features",
      path: "#features"
    },
    contact: {
      title: "Contact Reachable Ads - Get Started Today",
      description: "Ready to maximize your ad revenue? Contact Reachable Ads for personalized programmatic advertising solutions. Get started with our DSP and SSP platforms today.",
      keywords: "contact reachable ads, ad revenue optimization, programmatic advertising consultation, DSP SSP setup",
      path: "#contact"
    }
  },

  // Structured data templates
  structuredData: {
    organization: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Reachable Ads",
      "url": "https://reachableads.com",
      "logo": "https://ext.same-assets.com/3287740233/3861808789.png",
      "description": "Premier programmatic advertising platform offering DSP and SSP solutions for maximum ad revenue optimization",
      "foundingDate": "2020",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-555-REACH-ADS",
        "contactType": "customer service",
        "email": "info@reachableads.com"
      },
      "sameAs": [
        "https://twitter.com/reachableads",
        "https://linkedin.com/company/reachableads"
      ],
      "service": [
        {
          "@type": "Service",
          "name": "Demand Side Platform (DSP)",
          "description": "Programmatic advertising platform for advertisers to buy digital ad inventory"
        },
        {
          "@type": "Service", 
          "name": "Supply Side Platform (SSP)",
          "description": "Platform for publishers to sell their ad inventory programmatically"
        },
        {
          "@type": "Service",
          "name": "Rich Media Design",
          "description": "HTML5 banner creation and interactive ad design services"
        }
      ]
    },
    
    website: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Reachable Ads",
      "url": "https://reachableads.com",
      "description": "Premier programmatic advertising platform offering DSP and SSP solutions",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://reachableads.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  },

  // Social media configuration
  social: {
    twitter: {
      handle: "@reachableads",
      site: "@reachableads",
      cardType: "summary_large_image"
    },
    facebook: {
      appId: "" // Add if you have a Facebook app
    }
  },

  // Analytics configuration
  analytics: {
    googleAnalyticsId: process.env.REACT_APP_GA_TRACKING_ID || "G-XXXXXXXXXX", // Replace with actual GA4 ID
    gtmId: "", // Add if using Google Tag Manager
    trackingEvents: {
      formSubmissions: true,
      buttonClicks: true,
      pageViews: true,
      webVitals: true
    }
  }
};

export default seoConfig;
