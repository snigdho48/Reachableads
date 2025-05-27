// SEO validation utility for automated testing and pre-deployment checks
// This file provides comprehensive SEO validation and reporting

export class SEOValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
    this.recommendations = [];
  }

  // Main validation function
  validatePage(config = {}) {
    this.errors = [];
    this.warnings = [];
    this.recommendations = [];

    // Core SEO validations
    this.validateTitle();
    this.validateMetaDescription();
    this.validateHeadings();
    this.validateImages();
    this.validateLinks();
    this.validateStructuredData();
    this.validatePerformance();
    this.validateAccessibility();
    this.validateSocial();

    return this.getReport();
  }

  // Validate page title
  validateTitle() {
    const title = document.title;
    
    if (!title) {
      this.errors.push('Missing page title');
    } else {
      if (title.length < 30) {
        this.warnings.push(`Title too short (${title.length} chars). Recommended: 30-60 characters`);
      } else if (title.length > 60) {
        this.warnings.push(`Title too long (${title.length} chars). Recommended: 30-60 characters`);
      }

      // Check for keyword stuffing
      const words = title.toLowerCase().split(/\s+/);
      const wordCount = {};
      words.forEach(word => {
        wordCount[word] = (wordCount[word] || 0) + 1;
      });

      Object.entries(wordCount).forEach(([word, count]) => {
        if (count > 2 && word.length > 3) {
          this.warnings.push(`Potential keyword stuffing in title: "${word}" appears ${count} times`);
        }
      });
    }
  }

  // Validate meta description
  validateMetaDescription() {
    const metaDesc = document.querySelector('meta[name="description"]');
    
    if (!metaDesc) {
      this.errors.push('Missing meta description');
    } else {
      const content = metaDesc.getAttribute('content');
      if (!content) {
        this.errors.push('Empty meta description');
      } else {
        if (content.length < 120) {
          this.warnings.push(`Meta description too short (${content.length} chars). Recommended: 120-160 characters`);
        } else if (content.length > 160) {
          this.warnings.push(`Meta description too long (${content.length} chars). Recommended: 120-160 characters`);
        }
      }
    }
  }

  // Validate heading structure
  validateHeadings() {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const h1s = document.querySelectorAll('h1');

    // Check H1 tags
    if (h1s.length === 0) {
      this.errors.push('Missing H1 tag');
    } else if (h1s.length > 1) {
      this.warnings.push(`Multiple H1 tags found (${h1s.length}). Recommended: only one H1 per page`);
    }

    // Check heading hierarchy
    let previousLevel = 0;
    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.charAt(1));
      
      if (index === 0 && level !== 1) {
        this.warnings.push('First heading should be H1');
      }
      
      if (level > previousLevel + 1) {
        this.warnings.push(`Heading hierarchy skip detected: ${heading.tagName} after H${previousLevel}`);
      }
      
      previousLevel = level;

      // Check for empty headings
      if (!heading.textContent.trim()) {
        this.warnings.push(`Empty ${heading.tagName} tag found`);
      }
    });
  }

  // Validate images
  validateImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach((img, index) => {
      // Check alt attributes
      if (!img.hasAttribute('alt')) {
        this.errors.push(`Image ${index + 1} missing alt attribute`);
      } else if (img.getAttribute('alt') === '') {
        // Empty alt is OK for decorative images, but check context
        if (!img.hasAttribute('role') || img.getAttribute('role') !== 'presentation') {
          this.recommendations.push(`Image ${index + 1} has empty alt text. Consider adding descriptive text or role="presentation" for decorative images`);
        }
      }

      // Check for lazy loading
      if (!img.hasAttribute('loading') && img.getBoundingClientRect().top > window.innerHeight) {
        this.recommendations.push(`Image ${index + 1} could benefit from lazy loading (loading="lazy")`);
      }

      // Check image size optimization
      if (img.naturalWidth && img.naturalHeight) {
        const displayWidth = img.offsetWidth;
        const displayHeight = img.offsetHeight;
        
        if (img.naturalWidth > displayWidth * 2 || img.naturalHeight > displayHeight * 2) {
          this.recommendations.push(`Image ${index + 1} appears oversized. Consider optimizing for display size`);
        }
      }
    });
  }

  // Validate links
  validateLinks() {
    const links = document.querySelectorAll('a[href]');
    
    links.forEach((link, index) => {
      const href = link.getAttribute('href');
      
      // Check for empty or placeholder links
      if (!href || href === '#' || href === 'javascript:void(0)') {
        this.warnings.push(`Link ${index + 1} has placeholder or empty href`);
      }

      // Check external links for security
      if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
        const url = new URL(href);
        if (url.hostname !== window.location.hostname) {
          if (!link.hasAttribute('rel') || !link.getAttribute('rel').includes('noopener')) {
            this.recommendations.push(`External link ${index + 1} should include rel="noopener" for security`);
          }
        }
      }

      // Check for descriptive link text
      const linkText = link.textContent.trim().toLowerCase();
      if (['click here', 'read more', 'learn more', 'here'].includes(linkText)) {
        this.recommendations.push(`Link ${index + 1} uses generic text "${linkText}". Consider more descriptive text`);
      }
    });
  }

  // Validate structured data
  validateStructuredData() {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    
    if (scripts.length === 0) {
      this.recommendations.push('No structured data (JSON-LD) found. Consider adding schema markup');
    } else {
      scripts.forEach((script, index) => {
        try {
          const data = JSON.parse(script.textContent);
          if (!data['@context'] || !data['@type']) {
            this.warnings.push(`Structured data ${index + 1} missing required @context or @type`);
          }
        } catch (error) {
          this.errors.push(`Invalid JSON-LD in script ${index + 1}: ${error.message}`);
        }
      });
    }
  }

  // Validate performance aspects
  validatePerformance() {
    // Check for performance optimization
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
    const scripts = document.querySelectorAll('script[src]');

    if (stylesheets.length > 5) {
      this.recommendations.push(`Many stylesheets detected (${stylesheets.length}). Consider combining for better performance`);
    }

    if (scripts.length > 10) {
      this.recommendations.push(`Many script files detected (${scripts.length}). Consider bundling for better performance`);
    }

    // Check for resource hints
    const preconnects = document.querySelectorAll('link[rel="preconnect"]');
    if (preconnects.length === 0) {
      this.recommendations.push('Consider adding preconnect hints for external domains');
    }
  }

  // Validate accessibility features
  validateAccessibility() {
    // Check for skip links
    const skipLink = document.querySelector('a[href="#main"], a[href="#content"]');
    if (!skipLink) {
      this.recommendations.push('Consider adding skip navigation links for accessibility');
    }

    // Check for lang attribute
    if (!document.documentElement.hasAttribute('lang')) {
      this.errors.push('Missing lang attribute on html element');
    }

    // Check for aria-labels on form inputs without labels
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach((input, index) => {
      const id = input.getAttribute('id');
      const label = id ? document.querySelector(`label[for="${id}"]`) : null;
      
      if (!label && !input.hasAttribute('aria-label') && !input.hasAttribute('aria-labelledby')) {
        this.warnings.push(`Form input ${index + 1} missing label or aria-label`);
      }
    });
  }

  // Validate social media optimization
  validateSocial() {
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogImage = document.querySelector('meta[property="og:image"]');
    const twitterCard = document.querySelector('meta[name="twitter:card"]');

    if (!ogTitle) this.warnings.push('Missing Open Graph title');
    if (!ogDescription) this.warnings.push('Missing Open Graph description');
    if (!ogImage) this.warnings.push('Missing Open Graph image');
    if (!twitterCard) this.warnings.push('Missing Twitter Card meta tags');
  }

  // Generate validation report
  getReport() {
    const score = this.calculateScore();
    
    return {
      score,
      status: score >= 90 ? 'excellent' : score >= 70 ? 'good' : score >= 50 ? 'needs-improvement' : 'poor',
      errors: this.errors,
      warnings: this.warnings,
      recommendations: this.recommendations,
      summary: {
        totalIssues: this.errors.length + this.warnings.length,
        criticalIssues: this.errors.length,
        warnings: this.warnings.length,
        recommendations: this.recommendations.length
      }
    };
  }

  // Calculate SEO score
  calculateScore() {
    let score = 100;
    
    // Deduct points for errors (more severe)
    score -= this.errors.length * 10;
    
    // Deduct points for warnings (moderate)
    score -= this.warnings.length * 5;
    
    // Small deduction for missing recommendations
    score -= this.recommendations.length * 1;
    
    return Math.max(0, Math.min(100, score));
  }

  // Format report for console output
  logReport() {
    const report = this.getReport();
    
    console.group(`🔍 SEO Validation Report - Score: ${report.score}/100 (${report.status})`);
    
    if (report.errors.length > 0) {
      console.group('❌ Errors (Critical Issues)');
      report.errors.forEach(error => console.error(error));
      console.groupEnd();
    }
    
    if (report.warnings.length > 0) {
      console.group('⚠️ Warnings');
      report.warnings.forEach(warning => console.warn(warning));
      console.groupEnd();
    }
    
    if (report.recommendations.length > 0) {
      console.group('💡 Recommendations');
      report.recommendations.forEach(rec => console.info(rec));
      console.groupEnd();
    }
    
    console.groupEnd();
    
    return report;
  }
}

// Export singleton instance
export const seoValidator = new SEOValidator();

// Auto-validate in development mode
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  window.addEventListener('load', () => {
    // Delay validation to allow for dynamic content
    setTimeout(() => {
      seoValidator.logReport();
    }, 2000);
  });
}
