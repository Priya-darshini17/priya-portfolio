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

  it('renders sticky navigation with the 8 active sections and accessible mobile menu', () => {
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
    expect(within(header).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#home');

    // Language (Tamil) toggle & Motion toggle removed from Header per owner request
    expect(within(header).queryByRole('button', { name: 'தமிழ்' })).toBeNull();
    expect(within(header).queryByRole('button', { name: /reduce motion/i })).toBeNull();

    // Services & Freelance Work sections and nav items removed per owner request
    expect(within(header).queryByRole('link', { name: 'Services' })).toBeNull();
    expect(within(header).queryByRole('link', { name: 'Freelance Work' })).toBeNull();
    expect(document.getElementById('freelance')).toBeNull();

    // Mobile drawer opens, renders nav panel, and closes on Escape
    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    expect(mobilePanel).toBeInTheDocument();
    expect(
      within(mobilePanel as HTMLElement).getByRole('link', { name: 'Projects' }),
    ).toHaveAttribute('href', '#projects');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(document.getElementById('mobile-nav-panel')).not.toBeInTheDocument();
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

    // Download Resume links directly to the connected resume PDF
    const resumeLink = scoped.getByRole('link', { name: /download resume/i });
    expect(resumeLink).toHaveAttribute('href', '/Priyadarshini_K_Resume.pdf');
    expect(resumeLink).toHaveAttribute('download');

    // View My Work, Let's Collaborate, and Contact Me now link directly to live sections
    expect(scoped.getByRole('link', { name: /view my work/i })).toHaveAttribute(
      'href',
      '#projects',
    );
    expect(scoped.getByRole('link', { name: /let's collaborate/i })).toHaveAttribute(
      'href',
      '#robot-concierge',
    );
    expect(scoped.getByRole('link', { name: /contact me/i })).toHaveAttribute(
      'href',
      '#robot-concierge',
    );

    // "Click me · Say Hi" text clutter removed per owner request
    expect(scoped.queryByText(/click me/i)).toBeNull();

    // Static editorial robot visual container present
    expect(scoped.getByTestId('hero-ribbon-container')).toBeInTheDocument();
  });

  it('renders About with confirmed facts and owner-approved portrait photograph', () => {
    render(<App />);
    const about = document.getElementById('about') as HTMLElement;
    const scoped = within(about);

    expect(scoped.getByText('Puducherry, India')).toBeInTheDocument();
    const portrait = scoped.getByRole('img', { name: 'Priyadarshini K.' });
    expect(portrait).toHaveAttribute('src', '/priya-photo.jpeg');
  });

  it('renders confirmed resume skills across 3 groups and excludes unconfirmed technologies', () => {
    render(<App />);
    const skillsSection = document.getElementById('skills') as HTMLElement;
    const scoped = within(skillsSection);

    const confirmedSkills = [
      'Figma',
      'Canva',
      'Adobe XD',
      'Framer',
      'Blender',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'VS Code',
      'Python',
      'MySQL',
    ];
    for (const skill of confirmedSkills) {
      expect(scoped.getByText(skill)).toBeInTheDocument();
    }

    // Must NOT add React or Next.js to Priyadarshini's public skill inventory
    expect(scoped.queryByText('React')).toBeNull();
    expect(scoped.queryByText('Next.js')).toBeNull();
  });

  it('renders verified Academic & Project Journey milestones and confirmed Education details from resume', () => {
    render(<App />);

    const experience = document.getElementById('experience') as HTMLElement;
    expect(within(experience).getByText(/Academic & Project Journey/i)).toBeInTheDocument();
    expect(within(experience).getByText(/IJRASET/i)).toBeInTheDocument();

    const education = document.getElementById('education') as HTMLElement;
    const eduScope = within(education);
    expect(
      eduScope.getByText(/B\.Tech — Artificial Intelligence and Data Science/i),
    ).toBeInTheDocument();
    expect(eduScope.getByText(/Sri Manakula Vinayagar Engineering College/i)).toBeInTheDocument();
    expect(eduScope.getByText(/2023 – 2027/i)).toBeInTheDocument();
    expect(eduScope.getByText(/CGPA: 7\.30/i)).toBeInTheDocument();
    expect(eduScope.getByText(/HSLC \(12th Grade\)/i)).toBeInTheDocument();
    expect(eduScope.getByText(/SSLC \(10th Grade\)/i)).toBeInTheDocument();
    expect(eduScope.getByText(/Currently Studying/i)).toBeInTheDocument();
  });

  it('updates theme cleanly and triggers Robot Connect with Me flow from Contact menu', () => {
    render(<App />);

    // Theme toggle
    const themeBtn = screen.getByRole('button', { name: /switch to (light|dark) theme/i });
    const initialTheme = document.documentElement.getAttribute('data-theme');
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).not.toBe(initialTheme);

    // Bottom Contact section removed; clicking Contact in Header points to Robot with Connect with Me
    expect(document.getElementById('contact')).toBeNull();
    const header = screen.getByRole('banner');
    fireEvent.click(within(header).getByRole('link', { name: 'Contact' }));
    const bubble = screen.getByTestId('robot-speech-bubble');
    expect(bubble).toHaveTextContent('Hi Guys!');
    const connectBtn = within(bubble).getByRole('button', { name: /connect with me/i });
    fireEvent.click(connectBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
