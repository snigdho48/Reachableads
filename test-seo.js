// Test script to validate SEO elements
// Run this in the browser console to check current SEO state

function testSEO() {
  console.log('🔍 SEO Validation Test');
  console.log('=====================');
  
  // Check H1 tags
  const h1Tags = document.querySelectorAll('h1');
  console.log(`H1 tags found: ${h1Tags.length}`);
  h1Tags.forEach((h1, index) => {
    console.log(`  H1 ${index + 1}: "${h1.textContent.trim()}"`);
  });
  
  if (h1Tags.length === 0) {
    console.warn('⚠️ No H1 tags found');
  } else if (h1Tags.length > 1) {
    console.warn(`⚠️ Multiple H1 tags found (${h1Tags.length})`);
  } else {
    console.log('✅ Exactly one H1 tag found');
  }
  
  // Check page title
  const title = document.title;
  console.log(`Page title: "${title}"`);
  if (!title) {
    console.warn('⚠️ No page title found');
  } else {
    console.log('✅ Page title exists');
  }
  
  // Check meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    console.warn('⚠️ No meta description found');
  } else {
    console.log(`✅ Meta description: "${metaDesc.content}"`);
  }
  
  // Check Helmet usage
  const helmetElements = document.querySelectorAll('[data-react-helmet]');
  console.log(`Helmet-managed elements: ${helmetElements.length}`);
  
  // Check heading hierarchy
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  console.log('\nHeading structure:');
  headings.forEach((heading, index) => {
    const level = heading.tagName;
    const text = heading.textContent.trim().substring(0, 50) + '...';
    console.log(`  ${level}: ${text}`);
  });
  
  console.log('\n=====================');
  console.log('✅ SEO validation complete');
}

// Auto-run
testSEO();
