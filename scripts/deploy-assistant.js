#!/usr/bin/env node

/**
 * Production Deployment Assistant
 * Interactive guide for deploying to production
 */

const fs = require('fs');
const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class DeploymentAssistant {
  constructor() {
    this.steps = [
      { name: 'Environment Check', completed: false },
      { name: 'SEO Audit', completed: false },
      { name: 'Build Process', completed: false },
      { name: 'Performance Test', completed: false },
      { name: 'Final Verification', completed: false }
    ];
  }

  async start() {
    console.log('🚀 Reachable Ads - Production Deployment Assistant\n');
    console.log('This tool will guide you through the production deployment process.\n');

    await this.checkEnvironment();
    await this.runSEOAudit();
    await this.buildProject();
    await this.performanceTest();
    await this.finalChecklist();
    
    this.generateDeploymentReport();
    rl.close();
  }

  async askQuestion(question) {
    return new Promise((resolve) => {
      rl.question(question, resolve);
    });
  }

  async checkEnvironment() {
    console.log('📋 Step 1: Environment Configuration\n');
    
    if (!fs.existsSync('.env')) {
      console.log('❌ .env file not found!');
      console.log('   Please copy .env.example to .env and configure your values.\n');
      return;
    }

    const envContent = fs.readFileSync('.env', 'utf8');
    
    if (envContent.includes('G-XXXXXXXXXX')) {
      console.log('⚠️  Google Analytics tracking ID is still a placeholder');
      const updateGA = await this.askQuestion('   Do you want to update it now? (y/n): ');
      
      if (updateGA.toLowerCase() === 'y') {
        const gaId = await this.askQuestion('   Enter your GA4 tracking ID (G-XXXXXXXXXX): ');
        const updatedEnv = envContent.replace('G-XXXXXXXXXX', gaId);
        fs.writeFileSync('.env', updatedEnv);
        console.log('✅ Google Analytics ID updated\n');
      }
    } else {
      console.log('✅ Environment configuration looks good\n');
    }

    this.steps[0].completed = true;
  }

  async runSEOAudit() {
    console.log('🔍 Step 2: SEO Audit\n');
    
    try {
      console.log('Running comprehensive SEO audit...\n');
      execSync('node scripts/seo-audit.js', { stdio: 'inherit' });
      this.steps[1].completed = true;
    } catch (error) {
      console.log('❌ SEO audit failed. Please fix issues before proceeding.\n');
    }
  }

  async buildProject() {
    console.log('🏗️ Step 3: Build Process\n');
    
    const proceed = await this.askQuestion('Ready to build for production? (y/n): ');
    
    if (proceed.toLowerCase() === 'y') {
      try {
        console.log('Building project...\n');
        execSync('npm run build', { stdio: 'inherit' });
        console.log('\n✅ Build completed successfully\n');
        this.steps[2].completed = true;
      } catch (error) {
        console.log('❌ Build failed. Please fix errors and try again.\n');
      }
    }
  }

  async performanceTest() {
    console.log('⚡ Step 4: Performance Test\n');
    
    const runTest = await this.askQuestion('Run Lighthouse performance test? (y/n): ');
    
    if (runTest.toLowerCase() === 'y') {
      console.log('Note: This requires a running development server on localhost:3000\n');
      const hasServer = await this.askQuestion('Is your dev server running? (y/n): ');
      
      if (hasServer.toLowerCase() === 'y') {
        try {
          console.log('Running Lighthouse test...\n');
          execSync('npm run lighthouse', { stdio: 'inherit' });
          console.log('\n✅ Performance test completed\n');
          this.steps[3].completed = true;
        } catch (error) {
          console.log('⚠️ Lighthouse test failed or not available\n');
        }
      }
    } else {
      this.steps[3].completed = true;
    }
  }

  async finalChecklist() {
    console.log('📋 Step 5: Final Deployment Checklist\n');
    
    const checklist = [
      'Build directory contains all necessary files',
      'Sitemap.xml is generated and accessible',
      'Environment variables are configured',
      'Contact form API endpoint is ready',
      'Analytics tracking ID is set',
      'SSL certificate is configured for production'
    ];

    console.log('Please verify the following:\n');
    checklist.forEach((item, index) => {
      console.log(`${index + 1}. ${item}`);
    });

    console.log('\n');
    const allReady = await this.askQuestion('Are all items verified? (y/n): ');
    
    if (allReady.toLowerCase() === 'y') {
      this.steps[4].completed = true;
      console.log('✅ Final checklist completed\n');
    }
  }

  generateDeploymentReport() {
    console.log('=' .repeat(60));
    console.log('🎯 DEPLOYMENT READINESS REPORT');
    console.log('=' .repeat(60));

    const completed = this.steps.filter(step => step.completed).length;
    const total = this.steps.length;
    const percentage = Math.round((completed / total) * 100);

    console.log(`\n📊 Completion: ${completed}/${total} steps (${percentage}%)\n`);

    this.steps.forEach(step => {
      const icon = step.completed ? '✅' : '⚠️';
      console.log(`${icon} ${step.name}`);
    });

    if (percentage === 100) {
      console.log('\n🎉 READY FOR DEPLOYMENT!');
      console.log('\nNext steps:');
      console.log('1. Upload build/ directory to your web server');
      console.log('2. Configure server settings (see PRODUCTION_DEPLOYMENT.md)');
      console.log('3. Submit sitemap to search engines');
      console.log('4. Monitor performance in Google Analytics');
    } else {
      console.log('\n⚠️ DEPLOYMENT NOT READY');
      console.log('\nPlease complete all steps before deploying to production.');
    }

    console.log('\n📚 Documentation:');
    console.log('• PRODUCTION_DEPLOYMENT.md - Complete deployment guide');
    console.log('• FINAL_SEO_STATUS.md - Implementation overview');
    console.log('• README.md - Project documentation');

    console.log('\n' + '='.repeat(60));
  }
}

// Start the deployment assistant
const assistant = new DeploymentAssistant();
assistant.start().catch(console.error);
