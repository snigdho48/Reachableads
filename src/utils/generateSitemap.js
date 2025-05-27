// This file generates a comprehensive sitemap for SEO purposes
// Run this after building the app to generate sitemap.xml

const fs = require('fs');
const path = require('path');

const baseUrl = 'https://reachableads.com';

const routes = [
  {
    url: '',
    changefreq: 'weekly',
    priority: '1.0',
    lastmod: new Date().toISOString().split('T')[0],
    title: 'Reachable Ads - Premier Ad Network | DSP & SSP Solutions'
  },
  {
    url: '#products',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0],
    title: 'DSP & SSP Solutions - Programmatic Advertising Platforms'
  },
  {
    url: '#features',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0],
    title: 'Advanced Ad Technology Features - Reachable Ads'
  },
  {
    url: '#contact',
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0],
    title: 'Contact Reachable Ads - Get Started Today'
  },
  // Additional SEO-focused pages
  {
    url: '#why-choose-us',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0],
    title: 'Why Choose Reachable Ads - Benefits & Advantages'
  },
  {
    url: '#innovation',
    changefreq: 'monthly',
    priority: '0.6',
    lastmod: new Date().toISOString().split('T')[0],
    title: 'Innovation in Programmatic Advertising - Reachable Ads'
  }
];

const generateSitemap = () => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(__dirname, '../../public/sitemap.xml'), sitemap);
  console.log('Sitemap generated successfully!');
};

if (require.main === module) {
  generateSitemap();
}

module.exports = generateSitemap;
