# Reachable Ads - Premier Ad Network Website

A fully SEO-optimized React website for Reachable Ads, featuring comprehensive programmatic advertising solutions with DSP and SSP platforms.

## 🚀 Features

### SEO Optimization
- ✅ **Meta Tags & Open Graph**: Dynamic title/description generation with React Helmet
- ✅ **Structured Data**: Complete JSON-LD schemas for organization, services, and website
- ✅ **Performance**: Lazy loading, resource preloading, Core Web Vitals monitoring
- ✅ **Accessibility**: ARIA labels, semantic HTML, screen reader support
- ✅ **Analytics**: Google Analytics 4 integration with event tracking
- ✅ **Sitemap**: Automated XML sitemap generation
- ✅ **Server Config**: Gzip compression, security headers, caching policies

### Technical Stack
- **Frontend**: React 19.1.0 with Hooks
- **Styling**: Tailwind CSS with responsive design
- **Animations**: Framer Motion for smooth transitions
- **SEO**: React Helmet Async for meta management
- **Analytics**: Google Analytics 4 with Web Vitals
- **Performance**: Lazy loading, image optimization, resource hints

## 📦 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/reachableads.git
cd reachableads

# Install dependencies
npm install
# or
yarn install

# Create environment file
cp .env.example .env
# Edit .env with your actual values

# Start development server
npm start
# or
yarn start
```

## 🛠️ Available Scripts

### Development

```bash
# Start development server
npm start
```

Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building

```bash
# Build for production
npm run build
```

Builds the app for production to the `build` folder with optimizations and sitemap generation.

### SEO & Performance

```bash
# Generate sitemap
npm run generate-sitemap

# Run SEO audit
npm run seo-audit

# Performance testing with Lighthouse
npm run performance-test

# Pre-deployment check
npm run pre-deploy
```

### Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Google Analytics
REACT_APP_GA_TRACKING_ID=G-XXXXXXXXXX

# API Endpoints
REACT_APP_CONTACT_FORM_URL=https://api.reachableads.com/contact
REACT_APP_API_URL=https://api.reachableads.com

# Environment
REACT_APP_ENV=production
```

### SEO Configuration

SEO settings are centralized in `src/config/seoConfig.js`:

```javascript
export const seoConfig = {
  defaultTitle: "Reachable Ads - Premier Ad Network | DSP & SSP Solutions",
  defaultDescription: "Cutting-edge programmatic advertising solutions...",
  siteUrl: "https://reachableads.com",
  // ... more configuration
};
```

## 📊 SEO Features

### Meta Tags Management
- Dynamic title and description generation
- Open Graph tags for social media
- Twitter Card integration
- Canonical URLs and language settings

### Structured Data
- Organization schema with business information
- Service schemas for DSP/SSP offerings
- Website schema with search functionality
- Contact point and social media profiles

### Performance Optimization
- Lazy image loading with intersection observer
- Resource preloading and DNS prefetch
- Gzip compression and caching headers
- Core Web Vitals monitoring

### Analytics Integration
- Google Analytics 4 with custom events
- Form submission tracking
- Performance metrics monitoring
- User interaction analytics

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── SEO.jsx         # SEO meta tag management
│   ├── Analytics.jsx   # Google Analytics integration
│   ├── LazyImage.jsx   # Optimized image loading
│   └── ...
├── config/             # Configuration files
│   ├── seoConfig.js    # SEO settings
│   └── performanceConfig.js
├── utils/              # Utility functions
│   ├── generateSitemap.js
│   ├── performanceMonitor.js
│   └── seoValidator.js
└── ...
```

## 🚀 Deployment

### Pre-Deployment Checklist

1. **Environment Setup**
   - [ ] Update `.env` with production values
   - [ ] Configure Google Analytics tracking ID
   - [ ] Set up contact form API endpoint

2. **SEO Validation**
   - [ ] Run `npm run seo-audit`
   - [ ] Verify sitemap generation
   - [ ] Check meta tags and structured data

3. **Performance Testing**
   - [ ] Run `npm run performance-test`
   - [ ] Achieve Lighthouse scores: 90+ Performance, 95+ SEO
   - [ ] Verify Core Web Vitals

### Deployment Commands

```bash
# Complete pre-deployment check
npm run pre-deploy

# Build for production
npm run build

# Test production build locally
npm run analyze
```

### Server Configuration

For Apache servers, the included `.htaccess` file provides:

- Gzip compression
- Browser caching
- Security headers
- React Router support

For other servers, refer to `DEPLOYMENT_CHECKLIST.md` for configuration examples.

## 📈 Monitoring & Maintenance

### SEO Monitoring
- Google Search Console for search performance
- Google Analytics for user behavior
- Core Web Vitals monitoring
- Regular SEO audits with built-in validator

### Performance Monitoring
- Lighthouse CI for automated testing
- Real User Monitoring (RUM) with Web Vitals
- Performance budget alerts
- Resource loading optimization

## 🔍 SEO Tools & Utilities

### Built-in SEO Validator

```javascript
import { seoValidator } from './src/utils/seoValidator';

// Run SEO validation
const report = seoValidator.validatePage();
console.log(report);
```

### Performance Monitor

```javascript
import { performanceMonitor } from './src/utils/performanceMonitor';

// Get performance metrics
const metrics = performanceMonitor.getMetrics();
console.log(metrics);
```

## 📚 Documentation

- [`SEO_GUIDE.md`](./SEO_GUIDE.md) - Comprehensive SEO implementation guide
- [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md) - Pre-deployment checklist
- Component documentation in respective files

## 🐛 Troubleshooting

### Common Issues

1. **Analytics not tracking**
   - Verify `REACT_APP_GA_TRACKING_ID` in `.env`
   - Check browser console for errors

2. **Sitemap not generating**
   - Run `npm run generate-sitemap` manually
   - Check `src/utils/generateSitemap.js` for errors

3. **Poor Lighthouse scores**
   - Run `npm run performance-test` for detailed analysis
   - Check image optimization and lazy loading

### Development Mode SEO

In development, the SEO validator automatically runs and logs reports to the console. Check browser developer tools for SEO recommendations.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Run SEO validation: `npm run seo-audit`
4. Test performance: `npm run performance-test`
5. Submit a pull request

## 📄 License

This project is proprietary software for Reachable Ads.

## 📞 Support

For technical support or SEO-related questions:
- Email: dev@reachableads.com
- Documentation: See `SEO_GUIDE.md`
- Issues: Create GitHub issue with detailed description

---

**Last Updated**: May 27, 2025  
**SEO Score**: 95+ (Lighthouse)  
**Performance Score**: 90+ (Lighthouse)
