import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';

describe('PORT-004 Core Portfolio Experience', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
    document.documentElement.removeAttribute('data-motion');
  });

  it('renders sticky navigation with all 10 approved sections, safe upcoming states, and accessible mobile menu', () => {
    render(<App />);

    const header = screen.getByRole('banner');
    expect(within(header).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#home');
    expect(within(header).getByRole('link', { name: 'About Me' })).toHaveAttribute(
      'href',
      '#about',
    );
    expect(within(header).getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '#skills');
    expect(within(header).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '#projects',
    );
    expect(within(header).getByRole('link', { name: 'Experience' })).toHaveAttribute(
      'href',
      '#experience',
    );
    expect(within(header).getByRole('link', { name: 'Education' })).toHaveAttribute(
      'href',
      '#education',
    );
    expect(within(header).getByRole('link', { name: 'Certifications' })).toHaveAttribute(
      'href',
      '#certifications',
    );
    expect(within(header).getByRole('link', { name: 'Freelance Work' })).toHaveAttribute(
      'href',
      '#freelance',
    );
    expect(within(header).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '#contact',
    );

    // Services links directly to #freelance where all 8 confirmed services live (ISS-BILINGUAL-03 Option A)
    const servicesLink = within(header).getByRole('link', { name: 'Services' });
    expect(servicesLink).toHaveAttribute('href', '#freelance');
    expect(servicesLink).not.toHaveAttribute('aria-disabled');

    // Mobile drawer opens, renders nav panel with live Services link, and closes on Escape
    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    expect(mobilePanel).toBeInTheDocument();
    expect(
      within(mobilePanel as HTMLElement).getByRole('link', { name: 'Services' }),
    ).toHaveAttribute('href', '#freelance');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(document.getElementById('mobile-nav-panel')).not.toBeInTheDocument();

    // All 8 confirmed services are visible in the #freelance destination section
    const freelanceSection = document.getElementById('freelance');
    expect(freelanceSection).not.toBeNull();
    for (const service of [
      'UI/UX Design',
      'Website UI Design',
      'Responsive Website Development',
      'Frontend Development',
      'Mobile App UI Design',
      'Wireframing & Prototyping',
      'Landing Page Design',
      'Website Redesign',
    ]) {
      expect(within(freelanceSection as HTMLElement).getByText(service)).toBeInTheDocument();
    }
  });

  it('renders Hero with approved positioning, tagline, 5 CTAs, safe pending states, and static ribbon container', () => {
    render(<App />);

    const hero = document.getElementById('home');
    expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);

    expect(scoped.getByRole('heading', { level: 1 })).toHaveTextContent('Priyadarshini K.');
    expect(scoped.getByText('Creative UI/UX Designer & Frontend Developer')).toBeInTheDocument();
    expect(scoped.getByText('Designing meaningful digital experiences.')).toBeInTheDocument();

    // Explore My Skills links directly to #skills
    expect(scoped.getByRole('link', { name: /explore my skills/i })).toHaveAttribute(
      'href',
      '#skills',
    );

    // Download Resume is gracefully disabled until owner-approved PDF exists
    const resumeBtn = scoped.getByRole('button', { name: /download resume/i });
    expect(resumeBtn).toBeDisabled();

    // View My Work, Let's Collaborate, and Contact Me now link directly to live sections
    expect(scoped.getByRole('link', { name: /view my work/i })).toHaveAttribute(
      'href',
      '#projects',
    );
    expect(scoped.getByRole('link', { name: /let's collaborate/i })).toHaveAttribute(
      'href',
      '#contact',
    );
    expect(scoped.getByRole('link', { name: /contact me/i })).toHaveAttribute('href', '#contact');

    // Static editorial ribbon visual container present
    expect(scoped.getByTestId('hero-ribbon-container')).toBeInTheDocument();
  });

  it('renders About with confirmed facts and branded portrait fallback (no stock photo)', () => {
    render(<App />);
    const about = document.getElementById('about') as HTMLElement;
    const scoped = within(about);

    expect(scoped.getByText('Puducherry, India')).toBeInTheDocument();
    expect(scoped.getByText(/Portrait Pending Approval/i)).toBeInTheDocument();
    expect(scoped.queryByRole('img')).toBeNull();
  });

  it('renders strictly the 8 confirmed skills across 3 groups and excludes unconfirmed technologies', () => {
    render(<App />);
    const skillsSection = document.getElementById('skills') as HTMLElement;
    const scoped = within(skillsSection);

    const confirmedSkills = [
      'Figma',
      'Canva',
      'Framer',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'VS Code',
    ];
    for (const skill of confirmedSkills) {
      expect(scoped.getByText(skill)).toBeInTheDocument();
    }

    // Must NOT add React or Next.js to Priyadarshini's public skill inventory
    expect(scoped.queryByText('React')).toBeNull();
    expect(scoped.queryByText('Next.js')).toBeNull();
  });

  it('renders dignified empty Experience state and confirmed Education details', () => {
    render(<App />);

    const experience = document.getElementById('experience') as HTMLElement;
    expect(within(experience).getByText(/Experience Timeline Curating/i)).toBeInTheDocument();
    expect(within(experience).getByText(/Pending Owner Approval/i)).toBeInTheDocument();

    const education = document.getElementById('education') as HTMLElement;
    const eduScope = within(education);
    expect(
      eduScope.getByText(/B\.Tech — Artificial Intelligence and Data Science/i),
    ).toBeInTheDocument();
    expect(eduScope.getByText(/Sri Manakula Vinayagar Engineering College/i)).toBeInTheDocument();
    expect(eduScope.getByText('2027')).toBeInTheDocument();
    expect(eduScope.getByText(/Currently Studying/i)).toBeInTheDocument();
  });

  it('switches cleanly between English and Tamil and updates theme and motion controls', () => {
    render(<App />);

    // Language switch EN -> TA
    fireEvent.click(screen.getByRole('button', { name: 'தமிழ்' }));
    expect(document.documentElement.getAttribute('lang')).toBe('ta');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('பிரியதர்ஷினி K.');
    expect(screen.getByText('ஸ்ரீ மணக்குள விநாயகர் பொறியியல் கல்லூரி')).toBeInTheDocument();

    // Theme toggle
    const themeBtn = screen.getByRole('button', { name: /தீமிற்கு மாற்று/i });
    const initialTheme = document.documentElement.getAttribute('data-theme');
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).not.toBe(initialTheme);

    // Motion toggle
    const motionBtn = screen.getByRole('button', { name: /அனிமேஷனை/i });
    fireEvent.click(motionBtn);
    expect(document.documentElement.getAttribute('data-motion')).toBe('reduced');
  });
});
