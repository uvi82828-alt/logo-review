from pathlib import Path
import re, struct, sys

root = Path('.')
page = (root/'app/blog/why-logo-typography-matters/page.tsx').read_text()
content = (root/'content/blog/why-logo-typography-matters.md').read_text()
sitemap = (root/'app/sitemap.ts').read_text()
image = root/'public/images/blog/logo-critique/typography-spacing-review.png'
checks = {
    'page_exists': (root/'app/blog/why-logo-typography-matters/page.tsx').exists(),
    'content_exists': (root/'content/blog/why-logo-typography-matters.md').exists(),
    'hero_exists': image.exists(),
    'canonical_in_page': 'https://logoreview.org/blog/why-logo-typography-matters' in page,
    'canonical_in_content': 'https://logoreview.org/blog/why-logo-typography-matters' in content,
    'sitemap_entry': sitemap.count('${BASE_URL}/blog/why-logo-typography-matters') == 1,
    'one_h1_source': len(re.findall(r'<h1\b', page)) == 1,
    'has_alt': 'alt="A logo review board highlighting typography, spacing, and visual balance"' in page,
    'has_internal_links': all(x in page for x in ['/evaluation-criteria','/blog/why-your-logo-is-hard-to-read','/blog/how-to-choose-a-font-for-your-logo','/blog/how-to-review-a-logo-design','/tools/logo-analysis']),
    'article_schema': "'@type': 'Article'" in page and 'mainEntityOfPage' in page and 'datePublished' in page,
    'breadcrumb_schema': "'@type': 'BreadcrumbList'" in page,
    'faq_schema': "'@type': 'FAQPage'" in page,
    'factual_basis': 'Factual basis' in page and 'observable design-review practices' in page,
}
for k, v in checks.items(): print(f'{k}={v}')
if image.exists():
    data = image.read_bytes()
    w,h = struct.unpack('>II', data[16:24])
    print(f'hero_bytes={len(data)}')
    print(f'hero_dimensions={w}x{h}')
failed = [k for k,v in checks.items() if not v]
print('FAILED=' + ','.join(failed))
sys.exit(1 if failed else 0)
