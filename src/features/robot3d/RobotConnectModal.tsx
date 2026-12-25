import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { Button, TextLink } from '@/components';
import { SITE_IDENTITY } from '@/constants/site';

export interface RobotConnectModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

const VERIFIED_SOCIAL_LINKS = [
  { label: 'LinkedIn', href: SITE_IDENTITY.socialLinks.linkedin },
  { label: 'GitHub', href: SITE_IDENTITY.socialLinks.github },
  { label: 'Behance', href: SITE_IDENTITY.socialLinks.behance },
] as const;

/**
 * Glassmorphic "Connect with Me" Modal triggered from the Interactive 3D Robot.
 * Provides both:
 *   1. Direct mailto: link + 1-click Copy Email + verified LinkedIn/GitHub/Behance links.
 *   2. In-portfolio message composer that formats details directly into the visitor's email app.
 */
export function RobotConnectModal({ open, onClose }: RobotConnectModalProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const mailtoDirect = `mailto:${SITE_IDENTITY.publicEmail}`;

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && 'clipboard' in navigator) {
      void navigator.clipboard.writeText(SITE_IDENTITY.publicEmail).then(() => {
        setCopied(true);
        window.setTimeout(() => {
          setCopied(false);
        }, 2400);
      });
    }
  };

  const handleComposeSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanSubject =
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const bodyLines = [
      senderName.trim() ? `Name: ${senderName.trim()}` : '',
      senderEmail.trim() ? `Reply Email: ${senderEmail.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    const composedHref = `mailto:${SITE_IDENTITY.publicEmail}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`;
    setSubmittedNotice(true);
    window.location.href = composedHref;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="robot-connect-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-overlay)] p-4 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="liquid-glass-strong relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-modal)] sm:p-8">
        {/* Header + Close X */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div>
            <p className="font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-accent-text)] uppercase">
              Connect with Me
            </p>
            <h2 id="robot-connect-title" className="type-h3 mt-1 text-[var(--color-text-primary)]">
              Let&apos;s Start a Conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close connect dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface)]/70 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-accent)] hover:text-[var(--color-text-primary)]"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Option 1: Direct Email + Copy + Verified Socials */}
        <div className="mt-5 space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-canvas)]/65 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-wider text-[var(--color-accent-text)] uppercase">
              Direct Email
            </span>
            <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
              {SITE_IDENTITY.location}
            </span>
          </div>

          <p className="font-[var(--font-display)] text-base font-semibold break-all text-[var(--color-text-primary)] sm:text-lg">
            {SITE_IDENTITY.publicEmail}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={mailtoDirect}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--color-accent-foreground)] transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <Mail size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>Open Email App</span>
              <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </a>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              leftIcon={copied ? <Check size={14} /> : <Copy size={14} />}
              className="rounded-[var(--radius-pill)]"
            >
              {copied ? 'Copied' : 'Copy Email'}
            </Button>

            <div className="ml-auto flex flex-wrap items-center gap-3">
              {VERIFIED_SOCIAL_LINKS.map(({ label, href }) => (
                <TextLink
                  key={label}
                  href={href}
                  external
                  showExternalIcon
                  className="text-xs font-semibold text-[var(--color-accent-text)]"
                >
                  {label}
                </TextLink>
              ))}
            </div>
          </div>
        </div>

        {/* Option 2: Compose Message Right Inside Portfolio */}
        <form onSubmit={handleComposeSubmit} className="mt-6 space-y-4">
          <p className="font-mono text-[10px] tracking-wider text-[var(--color-text-muted)] uppercase">
            Or Compose Your Message Here
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="connect-name"
                className="mb-1 block text-xs font-medium text-[var(--color-text-secondary)]"
              >
                Your Name
              </label>
              <input
                id="connect-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                }}
                placeholder="Enter your name"
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)]/75 px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="connect-email"
                className="mb-1 block text-xs font-medium text-[var(--color-text-secondary)]"
              >
                Your Email
              </label>
              <input
                id="connect-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                }}
                placeholder="you@example.com"
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)]/75 px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="connect-subject"
              className="mb-1 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              Subject
            </label>
            <input
              id="connect-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
              }}
              placeholder="Project collaboration, UI/UX design, or role inquiry"
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)]/75 px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="connect-message"
              className="mb-1 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              Message
            </label>
            <textarea
              id="connect-message"
              rows={3}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
              }}
              placeholder="Share your message or project details..."
              className="w-full resize-none rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)]/75 px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Send size={15} strokeWidth={1.7} />}
              className="w-full rounded-[var(--radius-pill)] sm:w-auto"
            >
              Send via Email
            </Button>

            {submittedNotice && (
              <p className="type-caption text-[var(--color-accent-text)]">
                Email draft opened with your details.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
