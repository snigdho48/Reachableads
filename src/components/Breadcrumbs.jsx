import React from 'react';

const Breadcrumbs = ({ items, className = '' }) => {
  if (!items || items.length === 0) return null;

  const generateStructuredData = () => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url ? `${window.location.origin}${item.url}` : undefined
    }))
  });

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(generateStructuredData())}
      </script>
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex items-center space-x-2" role="list">
          {items.map((item, index) => (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <span className="mx-2 text-gray-400" aria-hidden="true">
                  /
                </span>
              )}
              {item.url ? (
                <a
                  href={item.url}
                  className="text-purple-600 hover:text-purple-800 hover:underline"
                  aria-current={index === items.length - 1 ? "page" : undefined}
                >
                  {item.name}
                </a>
              ) : (
                <span
                  className={index === items.length - 1 ? "text-gray-800 font-medium" : "text-gray-600"}
                  aria-current={index === items.length - 1 ? "page" : undefined}
                >
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;
