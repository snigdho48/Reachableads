#!/usr/bin/env node

/**
 * Pre-deployment Verification Script
 * Comprehensive check before production deployment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class DeploymentVerifier {
  constructor() {
    this.errors = [];
    this.warnings = [];
    this.passed = [];
  }

  log(type, message, details = '') {
    const icons = { error: '❌', warning: '⚠️', success: '✅', info: 'ℹ️' };
    console.log(`${icons[type]} ${message}`);
    if (details) console.log(`   ${details}`);
    
    if (type === 'error') this.errors.push(message);
    else if (type === 'warning') this.warnings.push(message);
    else if (type === 'success') this.passed.push(message);
  }

  checkEnvironmentVariables() {
    console.log('\n🔧 Checking Environment Configuration...\n');

    const envFile = '.env';
    if (!fs.existsSync(envFile)) {
      this.log('error', 'Missing .env file', 'Copy .env.example to .env and configure');
      return;
    }

    const envContent = fs.readFileSync(envFile, 'utf8');
    
    // Check for placeholder values
    if (envContent.includes('G-XXXXXXXXXX')) {
      this.log('warning', 'Google Analytics ID is still a placeholder', 'Update REACT_APP_GA_TRACKING_ID in .env');
    } else {
      this.log('success', 'Google Analytics ID configured');
    }

    if (envContent.includes('api.reachableads.com')) {
      this.log('success', 'API endpoints configured');
    } else {
      this.log('warning', 'API endpoints may need configuration', 'Verify REACT_APP_API_URL and REACT_APP_CONTACT_FORM_URL');
    }
  }

  checkBuildDirectory() {
    console.log('\n📦 Checking Build Output...\n');

    if (!fs.existsSync('build')) {
      this.log('error', 'Build directory missing', 'Run npm run build first');
      return;
    }

    const requiredFiles = [
      'build/index.html',
      'build/sitemap.xml',
      'build/robots.txt',
      'build/manifest.json'
    ];

    requiredFiles.forEach(file => {
      if (fs.existsSync(file)) {
        this.log('success', `${path.basename(file)} exists`);
      } else {
        this.log('error', `Missing ${file}`, 'Rebuild the project');
      }
    });

    // Check if static assets exist
    const staticDir = 'build/static';
    if (fs.existsSync(staticDir)) {
      const jsFiles = fs.readdirSync(`${staticDir}/js`).filter(f => f.endsWith('.js'));
      const cssFiles = fs.readdirSync(`${staticDir}/css`).filter(f => f.endsWith('.css'));
      
      this.log('success', `Build contains ${jsFiles.length} JS files and ${cssFiles.length} CSS files`);
    }
  }

  checkPackageJson() {
    console.log('\n📋 Checking Package Configuration...\n');

    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    const requiredScripts = ['build', 'generate-sitemap', 'seo-audit', 'lighthouse'];
    requiredScripts.forEach(script => {
      if (pkg.scripts[script]) {
        this.log('success', `Script '${script}' configured`);
      } else {
        this.log('error', `Missing script '${script}'`);
      }
    });

    // Check dependencies
    const requiredDeps = ['react-helmet-async', 'framer-motion', 'web-vitals'];
    requiredDeps.forEach(dep => {
      if (pkg.dependencies[dep]) {
        this.log('success', `Dependency '${dep}' installed`);
      } else {
        this.log('error', `Missing dependency '${dep}'`);
      }
    });
  }

  checkSEOFiles() {
    console.log('\n🎯 Checking SEO Implementation...\n');    const seoFiles = [
      'src/components/SEO.jsx',
      'src/components/Analytics.jsx',
      'src/utils/performanceMonitor.js',
      'src/utils/seoValidator.js',
      'src/utils/generateSitemap.js'
    ];

    seoFiles.forEach(file => {
      if (fs.existsSync(file)) {
        this.log('success', `${path.basename(file)} exists`);
        
        // Check for key implementations
        const content = fs.readFileSync(file, 'utf8');
        if (file.includes('SEO') && content.includes('application/ld+json')) {
          this.log('success', 'Structured data implementation found');
        }
        if (file.includes('Analytics') && content.includes('gtag')) {
          this.log('success', 'Google Analytics implementation found');
        }
      } else {
        this.log('error', `Missing ${file}`);
      }
    });
  }

  checkAccessibility() {
    console.log('\n♿ Checking Accessibility Implementation...\n');

    const files = ['src/components/Header.jsx', 'src/components/Contact.jsx'];
    let hasAriaLabels = false;

    files.forEach(file => {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        if (content.includes('aria-label') || content.includes('aria-describedby')) {
          hasAriaLabels = true;
        }
      }
    });

    if (hasAriaLabels) {
      this.log('success', 'ARIA labels implemented');
    } else {
      this.log('warning', 'Limited ARIA labels found', 'Consider adding more accessibility attributes');
    }
  }

  runBuildTest() {
    console.log('\n🔨 Testing Build Process...\n');

    try {
      execSync('npm run build', { stdio: 'pipe' });
      this.log('success', 'Build completed successfully');
    } catch (error) {
      this.log('error', 'Build failed', error.message);
      return false;
    }

    return true;
  }

  checkSecurityHeaders() {
    console.log('\n🔒 Checking Security Configuration...\n');

    const indexHtml = 'build/index.html';
    if (fs.existsSync(indexHtml)) {
      const content = fs.readFileSync(indexHtml, 'utf8');
      
      if (content.includes('Content-Security-Policy')) {
        this.log('success', 'Content Security Policy found');
      } else {
        this.log('warning', 'Consider adding Content Security Policy', 'Add CSP meta tag for enhanced security');
      }
    }

    // Check for HTTPS redirects in public files
    if (fs.existsSync('public/.htaccess') || fs.existsSync('public/_redirects')) {
      this.log('success', 'Redirect configuration found');
    } else {
      this.log('warning', 'No redirect configuration found', 'Consider adding HTTPS redirects');
    }
  }

  generateReport() {
    console.log('\n' + '='.repeat(80));
    console.log('🚀 DEPLOYMENT READINESS REPORT');
    console.log('='.repeat(80));

    const total = this.passed.length + this.errors.length + this.warnings.length;
    const score = total > 0 ? Math.round((this.passed.length / total) * 100) : 0;

    console.log(`\n📊 Readiness Score: ${score}%`);
    console.log(`✅ Passed: ${this.passed.length}`);
    console.log(`❌ Errors: ${this.errors.length}`);
    console.log(`⚠️  Warnings: ${this.warnings.length}`);

    if (this.errors.length === 0) {
      console.log('\n🎉 READY FOR DEPLOYMENT!');
      console.log('\nNext steps:');
      console.log('1. Update environment variables in .env');
      console.log('2. Run `npm run lighthouse` for performance validation');
      console.log('3. Deploy to your hosting platform');
      console.log('4. Submit sitemap to search engines');
    } else {
      console.log('\n🔧 ISSUES NEED ATTENTION');
      console.log('\nErrors to fix:');
      this.errors.forEach(error => console.log(`  • ${error}`));
    }

    if (this.warnings.length > 0) {
      console.log('\n⚠️  Recommendations:');
      this.warnings.forEach(warning => console.log(`  • ${warning}`));
    }

    console.log('\n📚 Documentation:');
    console.log('  • PRODUCTION_DEPLOYMENT.md - Complete deployment guide');
    console.log('  • SEO_COMPLETION_SUMMARY.md - Implementation overview');
    console.log('  • DEPLOYMENT_CHECKLIST.md - Detailed checklist');

    console.log('\n' + '='.repeat(80));
  }

  async run() {
    console.log('🚀 Starting Pre-Deployment Verification...\n');

    this.checkEnvironmentVariables();
    this.checkPackageJson();
    this.checkSEOFiles();
    this.checkAccessibility();
    this.checkSecurityHeaders();
    
    // Run build test
    if (this.runBuildTest()) {
      this.checkBuildDirectory();
    }

    this.generateReport();
  }
}

// Run the verification
const verifier = new DeploymentVerifier();
verifier.run().catch(console.error);
