#!/usr/bin/env node

/**
 * Comprehensive SEO Audit Script
 * Validates all SEO implementations and generates a detailed report
 */

const fs = require('fs');
const path = require('path');

class SEOAuditor {
  constructor() {
    this.results = {
      passed: [],
      failed: [],
      warnings: [],
      score: 0
    };
  }

  log(type, message, details = '') {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${type.toUpperCase()}: ${message}`;
    
    console.log(logMessage);
    if (details) console.log(`  Details: ${details}`);
    
    if (type === 'pass') this.results.passed.push(message);
    else if (type === 'fail') this.results.failed.push(message);
    else if (type === 'warn') this.results.warnings.push(message);
  }

  checkFile(filePath, description) {
    if (fs.existsSync(filePath)) {
      this.log('pass', `${description} exists`, filePath);
      return true;
    } else {
      this.log('fail', `${description} missing`, filePath);
      return false;
    }
  }

  checkFileContent(filePath, searchText, description) {
    if (!fs.existsSync(filePath)) {
      this.log('fail', `File not found for ${description}`, filePath);
      return false;
    }

    const content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(searchText)) {
      this.log('pass', description);
      return true;
    } else {
      this.log('fail', description, `Missing: ${searchText}`);
      return false;
    }
  }

  async auditBasicSEO() {
    console.log('\n🔍 Auditing Basic SEO Configuration...\n');

    // Check required files
    this.checkFile('public/robots.txt', 'robots.txt');
    this.checkFile('public/manifest.json', 'Web App Manifest');
    this.checkFile('build/sitemap.xml', 'XML Sitemap');
      // Check index.html meta tags
    this.checkFileContent('public/index.html', 'name="description"', 'Meta description in index.html');
    this.checkFileContent('public/index.html', '<meta name="viewport"', 'Viewport meta tag');
    this.checkFileContent('public/index.html', '<link rel="canonical"', 'Canonical URL');
  }

  async auditReactHelmet() {
    console.log('\n⚛️ Auditing React Helmet Configuration...\n');    this.checkFileContent('src/components/SEO.jsx', 'react-helmet-async', 'React Helmet Async implementation');
    this.checkFileContent('src/components/SEO.jsx', 'property="og:', 'Open Graph tags');
    this.checkFileContent('src/components/SEO.jsx', 'name="twitter:', 'Twitter Card tags');
    this.checkFileContent('src/components/SEO.jsx', 'application/ld+json', 'Structured Data (JSON-LD)');
  }

  async auditPerformance() {
    console.log('\n⚡ Auditing Performance Configuration...\n');

    this.checkFileContent('src/utils/performanceMonitor.js', 'getCLS', 'Core Web Vitals monitoring');
    this.checkFileContent('src/utils/performanceMonitor.js', 'getFID', 'First Input Delay tracking');
    this.checkFileContent('src/utils/performanceMonitor.js', 'getLCP', 'Largest Contentful Paint tracking');
    this.checkFileContent('src/components/LazyImage.jsx', 'IntersectionObserver', 'Lazy loading implementation');
  }

  async auditAnalytics() {
    console.log('\n📊 Auditing Analytics Configuration...\n');    this.checkFileContent('src/components/Analytics.jsx', 'gtag', 'Google Analytics implementation');
    this.checkFileContent('src/App.js', 'process.env.REACT_APP_GA_TRACKING_ID', 'Environment variable usage');
    
    // Check if .env.example exists with proper variables
    this.checkFileContent('.env.example', 'REACT_APP_GA_TRACKING_ID', 'GA tracking ID in environment template');
  }

  async auditAccessibility() {
    console.log('\n♿ Auditing Accessibility Features...\n');

    this.checkFileContent('src/components/Header.jsx', 'aria-label', 'ARIA labels in navigation');
    this.checkFileContent('src/components/Contact.jsx', 'aria-describedby', 'Form accessibility attributes');
    this.checkFileContent('src/App.css', ':focus', 'Focus indicators in CSS');
  }

  async auditBuildConfiguration() {
    console.log('\n🏗️ Auditing Build Configuration...\n');

    // Check package.json scripts
    this.checkFileContent('package.json', '"generate-sitemap"', 'Sitemap generation script');
    this.checkFileContent('package.json', '"seo-audit"', 'SEO audit script');
    this.checkFileContent('package.json', '"lighthouse"', 'Lighthouse testing script');

    // Check if build directory exists
    this.checkFile('build', 'Build directory');
  }

  generateScore() {
    const total = this.results.passed.length + this.results.failed.length;
    this.results.score = total > 0 ? Math.round((this.results.passed.length / total) * 100) : 0;
  }

  generateReport() {
    console.log('\n' + '='.repeat(80));
    console.log('🎯 SEO AUDIT REPORT');
    console.log('='.repeat(80));

    this.generateScore();

    console.log(`\n📊 Overall Score: ${this.results.score}%`);
    console.log(`✅ Passed: ${this.results.passed.length}`);
    console.log(`❌ Failed: ${this.results.failed.length}`);
    console.log(`⚠️  Warnings: ${this.results.warnings.length}`);

    if (this.results.failed.length > 0) {
      console.log('\n❌ Failed Checks:');
      this.results.failed.forEach(item => console.log(`  • ${item}`));
    }

    if (this.results.warnings.length > 0) {
      console.log('\n⚠️  Warnings:');
      this.results.warnings.forEach(item => console.log(`  • ${item}`));
    }

    console.log('\n✅ Passed Checks:');
    this.results.passed.forEach(item => console.log(`  • ${item}`));

    // Recommendations
    console.log('\n🚀 Next Steps:');
    if (this.results.score >= 90) {
      console.log('  • Your site is production-ready!');
      console.log('  • Run `npm run lighthouse` for detailed performance analysis');
      console.log('  • Update .env with your actual Google Analytics tracking ID');
      console.log('  • Configure your contact form API endpoint');
    } else if (this.results.score >= 70) {
      console.log('  • Address the failed checks above');
      console.log('  • Run this audit again to verify fixes');
      console.log('  • Consider running Lighthouse for detailed analysis');
    } else {
      console.log('  • Critical issues need to be addressed');
      console.log('  • Review the failed checks and fix them');
      console.log('  • Ensure all required files are present');
    }

    console.log('\n📖 Documentation:');
    console.log('  • DEPLOYMENT_CHECKLIST.md - Production deployment guide');
    console.log('  • SEO_COMPLETION_SUMMARY.md - Complete implementation overview');
    console.log('  • README.md - Project documentation and setup');

    console.log('\n' + '='.repeat(80));
  }

  async run() {
    console.log('🚀 Starting Comprehensive SEO Audit...');
    
    await this.auditBasicSEO();
    await this.auditReactHelmet();
    await this.auditPerformance();
    await this.auditAnalytics();
    await this.auditAccessibility();
    await this.auditBuildConfiguration();
    
    this.generateReport();
  }
}

// Run the audit
const auditor = new SEOAuditor();
auditor.run().catch(console.error);
