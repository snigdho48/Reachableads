import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = "Reachable Ads - Premier Ad Network | DSP & SSP Solutions",
  description = "Reachable Ads offers cutting-edge programmatic advertising solutions with our DSP and SSP platforms. Maximize your ad revenue with brand-safe, targeted advertising across 23+ categories. Contact us today!",
  keywords = "ad network, DSP, SSP, programmatic advertising, digital advertising, ad exchange, brand safety, HTML5 banners, CPM, CPC, CTR, ad revenue optimization, publisher monetization, advertiser solutions",
  image = "https://ext.same-assets.com/3287740233/3861808789.png",
  url = "https://reachableads.com",
  type = "website",
  author = "Reachable Ads",
  siteName = "Reachable Ads",
  locale = "en_US",
  structuredData,
  noIndex = false
}) => {
  const canonicalUrl = url;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"} />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={locale} />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@reachableads" />
      <meta name="twitter:site" content="@reachableads" />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#7c3aed" />
      <meta name="msapplication-TileColor" content="#7c3aed" />
      <meta name="application-name" content={siteName} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
      
      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://ext.same-assets.com" />
      <link rel="dns-prefetch" href="https://ext.same-assets.com" />
    </Helmet>
  );
};

export default SEO;
