# 🚀 Production Deployment Guide - Reachable Ads

## Pre-Deployment Checklist

### 1. Environment Configuration

#### Update `.env` for Production:
```bash
# Replace with your actual Google Analytics 4 tracking ID
REACT_APP_GA_TRACKING_ID=G-XXXXXXXXXX

# Update with your production API endpoints
REACT_APP_API_URL=https://api.reachableads.com
REACT_APP_CONTACT_FORM_URL=https://api.reachableads.com/contact

# Set environment to production
REACT_APP_ENV=production
```

### 2. API Configuration

#### Contact Form Backend Setup:
Your contact form is configured to send data to `REACT_APP_CONTACT_FORM_URL`. Ensure your backend accepts:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Company Name",
  "message": "Message content",
  "metadata": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "source": "contact_form",
    "userAgent": "Mozilla/5.0...",
    "url": "https://reachableads.com#contact"
  }
}
```

### 3. Build and Deploy

#### Build for Production:
```bash
npm run build
```

#### Run SEO Audit:
```bash
node scripts/seo-audit.js
```

#### Performance Test:
```bash
npm run lighthouse
```

### 4. Server Configuration

#### Apache (.htaccess):
```apache
# Enable Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain text/html text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser caching
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>

# Security headers
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"

# React Router support
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

#### Nginx Configuration:
```nginx
server {
    listen 80;
    listen 443 ssl;
    server_name reachableads.com www.reachableads.com;

    root /var/www/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Cache static assets
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # React Router support
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";
}
```

### 5. SEO Verification

#### Submit to Search Engines:
1. **Google Search Console**:
   - Add property: `https://reachableads.com`
   - Submit sitemap: `https://reachableads.com/sitemap.xml`
   - Verify ownership with HTML file or DNS

2. **Bing Webmaster Tools**:
   - Add site: `https://reachableads.com`
   - Submit sitemap
   - Verify ownership

#### Performance Monitoring:
```bash
# Run Lighthouse audit
npm run lighthouse

# Check Core Web Vitals
# Your site includes automatic monitoring in production
```

### 6. Analytics Setup

#### Google Analytics 4:
1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID (format: G-XXXXXXXXXX)
3. Update `.env` with your tracking ID
4. Deploy updated build

#### Verify Analytics:
- Use Google Analytics Real-Time reports
- Check console for any GA4 errors
- Verify custom events are firing

### 7. Social Media Setup

#### Update Open Graph Data:
Your site includes dynamic OG tags. Verify with:
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

### 8. Final Verification

#### Production Health Check:
```bash
# 1. Test all pages load correctly
curl -I https://reachableads.com

# 2. Verify sitemap is accessible
curl -I https://reachableads.com/sitemap.xml

# 3. Check robots.txt
curl https://reachableads.com/robots.txt

# 4. Verify HTTPS is working
curl -I https://reachableads.com | grep -i strict-transport-security
```

#### SEO Validation Tools:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Screaming Frog SEO Spider](https://www.screamingfrog.co.uk/seo-spider/)

### 9. Monitoring Setup

#### Performance Monitoring:
Your site includes built-in monitoring that will:
- Track Core Web Vitals automatically
- Send performance data to Google Analytics
- Alert on performance budget violations
- Monitor real user metrics (RUM)

#### SEO Monitoring:
- Set up Google Search Console alerts
- Monitor organic traffic in GA4
- Track keyword rankings
- Monitor site health with automated tools

---

## 🎉 Congratulations!

Your Reachable Ads website is now fully optimized for SEO and ready for production deployment. The implementation includes:

✅ **Complete SEO Setup** - Meta tags, structured data, sitemaps
✅ **Performance Optimization** - Core Web Vitals, lazy loading, caching
✅ **Analytics Integration** - GA4 with custom events and monitoring
✅ **Accessibility Compliance** - ARIA labels, semantic HTML, keyboard navigation
✅ **Mobile Optimization** - Responsive design, mobile-first approach
✅ **Security Headers** - XSS protection, content type validation
✅ **Social Media Ready** - Open Graph, Twitter Cards, LinkedIn optimization

**Next Steps**: Update your environment variables, deploy to production, and submit to search engines!

**Support**: Refer to `SEO_COMPLETION_SUMMARY.md` for implementation details and maintenance guidelines.
