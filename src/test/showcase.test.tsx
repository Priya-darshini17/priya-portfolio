import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { LocaleProvider } from '@/features/locale/LocaleProvider';
import { CertificationsAchievementsSection, FreelanceSection, ProjectsSection } from '@/sections';
import type {
  AchievementRecord,
  CertificationRecord,
  FreelanceRecord,
  ProjectRecord,
} from '@/types/showcase';
import { isSafeHttpUrl } from '@/utils/url';

const TEST_PROJECTS: readonly ProjectRecord[] = [
  {
    id: 'test-proj-1',
    title: { en: 'Sample UI System', ta: 'மாதிரி UI அமைப்பு' },
    description: { en: 'Synthetic test fixture for website UI/UX.' },
    category: 'website-ui-ux',
    status: 'published',
    publicationApproved: true,
    verifiedTechnologies: ['Figma'],
    verifiedRole: { en: 'UI/UX Designer' },
    liveUrl: 'https://example.com/live',
    repositoryUrl: 'javascript:alert(1)',
    caseStudy: {
      overview: { en: 'Overview text for test verification.' },
      individualContribution: { en: 'Led wireframing and component layout.' },
      challenges: [{ en: 'Tight timeline' }],
      links: [
        { label: { en: 'Design Spec' }, url: 'https://example.com/spec' },
        { label: { en: 'Unsafe Link' }, url: 'javascript:void(0)' },
      ],
    },
  },
  {
    id: 'test-proj-2',
    title: { en: 'Sample Mobile Flow' },
    description: { en: 'Synthetic test fixture for mobile UI/UX.' },
    category: 'mobile-app-ui-ux',
    status: 'published',
    publicationApproved: true,
  },
  {
    id: 'test-proj-unapproved',
    title: { en: 'Unapproved Draft Project' },
    description: { en: 'Must never appear publicly.' },
    category: 'frontend-websites',
    status: 'published',
    publicationApproved: false,
  },
];

const TEST_CERTS: readonly CertificationRecord[] = [
  {
    id: 'cert-1',
    title: { en: 'Verified Test Certificate' },
    issuer: 'Test Institute',
    issueDate: '2026',
    credentialId: 'PRIVATE-ID-999',
    publishCredentialId: false,
    verificationUrl: 'https://example.com/verify',
    publicationApproved: true,
  },
  {
    id: 'cert-unapproved',
    title: { en: 'Unapproved Certificate' },
    issuer: 'Hidden',
    issueDate: '2026',
    publicationApproved: false,
  },
];

const TEST_ACHIEVEMENTS: readonly AchievementRecord[] = [
  {
    id: 'ach-1',
    title: { en: 'Design Hackathon' },
    eventOrOrganization: 'Test Org',
    date: '2026',
    recognitionType: 'participation',
    publicationApproved: true,
  },
  {
    id: 'ach-2',
    title: { en: 'UI Design Challenge' },
    eventOrOrganization: 'Test Org',
    date: '2026',
    recognitionType: 'award',
    awardOrPosition: { en: 'First Place' },
    publicationApproved: true,
  },
];

const TEST_FREELANCE: readonly FreelanceRecord[] = [
  {
    id: 'free-1',
    title: { en: 'Landing Page Redesign' },
    projectType: 'website-redesign',
    clientKind: 'organization',
    clientName: 'Secret Corp',
    clientPublicationApproved: false,
    scope: { en: 'Redesigned responsive landing page.' },
    responsibilities: { en: 'UI design and frontend markup.' },
    publicUrl: 'https://example.com/client-work',
    publicationApproved: true,
  },
];

describe('PORT-005 Showcase Sections & Content Integrity', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('lang', 'en');
  });

  it('renders verified resume projects with real GitHub repo link, certifications, achievements, and no Freelance section', () => {
    render(<App />);

    const projects = document.getElementById('projects') as HTMLElement;
    expect(within(projects).getByText('Medicloud')).toBeInTheDocument();
    expect(
      within(projects).getByText(/G-Wave — Green Wave Traffic Optimizer/i),
    ).toBeInTheDocument();
    expect(within(projects).getByText('E-Commerce Re-Engagement System')).toBeInTheDocument();
    const repoLink = within(projects).getByRole('link', { name: /Source Code/i });
    expect(repoLink).toHaveAttribute(
      'href',
      'https://github.com/Priya-darshini17/E-commerce-cart-mail-reminder',
    );
    expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');

    const certs = document.getElementById('certifications') as HTMLElement;
    expect(within(certs).getByText('NPTEL')).toBeInTheDocument();
    expect(within(certs).getByText('Google Developers')).toBeInTheDocument();
    expect(within(certs).getByText(/CodeSpark — 72 Hour Build Challenge/i)).toBeInTheDocument();
    expect(within(certs).getByText(/IJRASET Research Publication/i)).toBeInTheDocument();

    expect(document.getElementById('freelance')).toBeNull();
  });

  it('filters approved projects accurately, hides unapproved drafts, validates external URLs, and toggles CaseStudyPanel', () => {
    render(
      <LocaleProvider>
        <ProjectsSection projects={TEST_PROJECTS} />
      </LocaleProvider>,
    );

    // Unapproved project must never render
    expect(screen.queryByText('Unapproved Draft Project')).toBeNull();
    expect(screen.getByText('Sample UI System')).toBeInTheDocument();
    expect(screen.getByText('Sample Mobile Flow')).toBeInTheDocument();

    // Unsafe javascript: repo URL must not render; safe https URL enforces rel="noopener noreferrer"
    const liveLink = screen.getByRole('link', { name: 'Live Project' });
    expect(liveLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByRole('link', { name: 'Source Code' })).toBeNull();

    // Functional filtering: Mobile App UI/UX
    fireEvent.click(screen.getByRole('button', { name: 'Mobile App UI/UX' }));
    expect(screen.queryByText('Sample UI System')).toBeNull();
    expect(screen.getByText('Sample Mobile Flow')).toBeInTheDocument();

    // Functional filtering: empty category -> reset filter
    fireEvent.click(screen.getByRole('button', { name: 'Frontend Websites' }));
    expect(screen.getByText(/No Published Projects in This Category/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Show All Projects' }));
    expect(screen.getByText('Sample UI System')).toBeInTheDocument();

    // Expandable case study panel renders present fields & omits absent fields
    const expandBtn = screen.getByRole('button', { name: 'View Case Study' });
    expect(expandBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(expandBtn);
    expect(expandBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Overview text for test verification.')).toBeInTheDocument();
    expect(screen.getByText('Led wireframing and component layout.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Design Spec' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.queryByRole('link', { name: 'Unsafe Link' })).toBeNull();
    // Absent optional section must not render
    expect(screen.queryByText('Target Audience')).toBeNull();
  });

  it('enforces certification credential privacy, distinguishes achievement participation vs awards, and protects freelance client confidentiality', () => {
    render(
      <LocaleProvider>
        <CertificationsAchievementsSection
          certifications={TEST_CERTS}
          achievements={TEST_ACHIEVEMENTS}
        />
        <FreelanceSection engagements={TEST_FREELANCE} />
      </LocaleProvider>,
    );

    // Certifications: unapproved excluded, private credentialId hidden, safe link enforced
    expect(screen.getByText('Verified Test Certificate')).toBeInTheDocument();
    expect(screen.queryByText('Unapproved Certificate')).toBeNull();
    expect(screen.queryByText(/PRIVATE-ID-999/)).toBeNull();
    expect(screen.getByRole('link', { name: 'Verify Credential' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );

    // Achievements: distinguishes Participation vs Award / Winner
    expect(screen.getByText('Participation')).toBeInTheDocument();
    expect(screen.getByText('Award / Winner')).toBeInTheDocument();

    // Freelance: protects confidential client name when clientPublicationApproved is false
    expect(screen.queryByText(/Secret Corp/)).toBeNull();
    expect(screen.getByText(/Confidential Client/i)).toBeInTheDocument();
  });

  it('renders English showcase sections cleanly and validates safe HTTP URLs', () => {
    expect(isSafeHttpUrl('https://example.com')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('')).toBe(false);

    render(<App />);

    expect(screen.getByText('Selected Work')).toBeInTheDocument();
    expect(screen.getByText('Credentials & Recognitions')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'தமிழ்' })).toBeNull();
  });
});
