import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageToggle } from '@/components';
import { LocaleProvider } from '@/features/locale/LocaleProvider';
import indexHtml from '../../index.html?raw';
import notFoundHtml from '../../public/404.html?raw';
import ogPreviewSvg from '../../public/og-preview.svg?raw';
import robotsTxt from '../../public/robots.txt?raw';
import sitemapXml from '../../public/sitemap.xml?raw';

const PROD_ORIGIN = 'https://priyadarshini-portfolio.pages.dev';

describe('PORT-010 / PORT-027 Technical SEO, Structured Data & Bilingual Metadata', () => {
  it('validates index.html canonical URL, absolute Open Graph/Twitter metadata, and verified JSON-LD Person schema', () => {
    expect(indexHtml).toContain(`rel="canonical" href="${PROD_ORIGIN}/"`);
    expect(indexHtml).toContain(`property="og:url" content="${PROD_ORIGIN}/"`);
    expect(indexHtml).toContain('property="og:title"');
    expect(indexHtml).toContain('property="og:description"');
    expect(indexHtml).toContain('property="og:type" content="website"');
    expect(indexHtml).toContain(`property="og:image" content="${PROD_ORIGIN}/og-preview.png"`);
    expect(indexHtml).toContain('property="og:image:width" content="1200"');
    expect(indexHtml).toContain('property="og:image:height" content="630"');
    expect(indexHtml).toContain('name="twitter:card" content="summary_large_image"');
    expect(indexHtml).toContain('name="twitter:title"');
    expect(indexHtml).toContain('name="twitter:description"');
    expect(indexHtml).toContain(`name="twitter:image" content="${PROD_ORIGIN}/og-preview.png"`);
    expect(indexHtml).toContain('name="robots" content="index, follow"');
    expect(indexHtml).toContain('rel="icon" type="image/svg+xml" href="/favicon.svg"');
    // Must not generate invalid hreflang links to non-existent routes
    expect(indexHtml).not.toContain('hreflang=');

    const jsonLdMatch = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(indexHtml);
    expect(jsonLdMatch).not.toBeNull();
    const schema = JSON.parse(jsonLdMatch?.[1] ?? '{}') as {
      '@type'?: string;
      name?: string;
      url?: string;
      jobTitle?: string;
      knowsAbout?: string[];
    };
    expect(schema['@type']).toBe('Person');
    expect(schema.name).toBe('Priyadarshini K.');
    expect(schema.url).toBe(`${PROD_ORIGIN}/`);
    expect(schema.jobTitle).toBe('Creative UI/UX Designer & Frontend Developer');
    expect(schema.knowsAbout).not.toContain('React');
    expect(schema.knowsAbout).not.toContain('Next.js');
  });

  it('includes valid robots.txt, sitemap.xml, og-preview.svg, and static 404.html in public/', () => {
    expect(robotsTxt).toContain('User-agent: *');
    expect(robotsTxt).toContain('Allow: /');
    expect(robotsTxt).toContain(`Sitemap: ${PROD_ORIGIN}/sitemap.xml`);
    expect(sitemapXml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(sitemapXml).toContain(`<loc>${PROD_ORIGIN}/</loc>`);
    expect(ogPreviewSvg).toContain('Priyadarshini K.');
    expect(notFoundHtml).toContain('Page Not Found');
  });

  it('updates document.title dynamically when switching between English and Tamil', () => {
    render(
      <LocaleProvider>
        <LanguageToggle />
      </LocaleProvider>,
    );

    expect(document.title).toContain('Priyadarshini K.');
    fireEvent.click(screen.getByRole('button', { name: 'தமிழ்' }));
    expect(document.title).toContain('பிரியதர்ஷினி K.');
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.title).toContain('Priyadarshini K.');
  });
});
