import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageToggle } from '@/components';
import { LocaleProvider } from '@/features/locale/LocaleProvider';
import indexHtml from '../../index.html?raw';
import notFoundHtml from '../../public/404.html?raw';
import ogPreviewSvg from '../../public/og-preview.svg?raw';
import robotsTxt from '../../public/robots.txt?raw';

describe('PORT-010 Technical SEO, Structured Data & Bilingual Metadata', () => {
  it('validates index.html SEO metadata, Open Graph, JSON-LD Person schema, and absence of unpurchased canonical URLs', () => {
    expect(indexHtml).toContain('property="og:title"');
    expect(indexHtml).toContain('property="og:description"');
    expect(indexHtml).toContain('property="og:image" content="/og-preview.svg"');
    expect(indexHtml).toContain('name="twitter:card" content="summary_large_image"');
    expect(indexHtml).toContain('name="robots" content="index, follow"');
    expect(indexHtml).toContain('rel="icon" type="image/svg+xml" href="/favicon.svg"');
    // Must not hardcode an unpurchased canonical URL while PEND-011 is pending
    expect(indexHtml).not.toContain('rel="canonical"');
    // Must not generate invalid hreflang links to non-existent routes
    expect(indexHtml).not.toContain('hreflang=');

    const jsonLdMatch = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(indexHtml);
    expect(jsonLdMatch).not.toBeNull();
    const schema = JSON.parse(jsonLdMatch?.[1] ?? '{}') as {
      '@type'?: string;
      name?: string;
      jobTitle?: string;
      knowsAbout?: string[];
    };
    expect(schema['@type']).toBe('Person');
    expect(schema.name).toBe('Priyadarshini K.');
    expect(schema.jobTitle).toBe('Creative UI/UX Designer & Frontend Developer');
    expect(schema.knowsAbout).not.toContain('React');
    expect(schema.knowsAbout).not.toContain('Next.js');
  });

  it('includes valid robots.txt, og-preview.svg, and static 404.html in public/', () => {
    expect(robotsTxt).toContain('User-agent: *');
    expect(robotsTxt).toContain('Allow: /');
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
