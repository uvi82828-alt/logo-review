const fs=require('fs');
const title='Why Your Logo Looks Generic (and How to Make It More Distinctive)';
const description='Why does your logo look generic? Diagnose weak distinction, vague meaning, and poor application fit, then choose focused improvements for a more recognisable mark.';
const sitemap=fs.readFileSync('app/sitemap.ts','utf8');
const page=fs.readFileSync('app/blog/why-your-logo-looks-generic/page.tsx','utf8');
console.log(JSON.stringify({title_length:title.length,description_length:description.length,canonical_count:(sitemap.match(/why-your-logo-looks-generic/g)||[]).length,article_jsonld:page.includes("'@type': 'Article'"),breadcrumb_jsonld:page.includes("'@type': 'BreadcrumbList'"),links:['/evaluation-criteria','/examples/restaurant-logo-review','/tools/logo-analysis','/blog/what-makes-a-good-logo','/blog/how-to-critique-a-logo','/blog/logo-design-checklist'].map(x=>[x,page.includes(x)])},null,2));
