import { fireEvent, render, screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  FormField,
  IconButton,
  Input,
  LoadingIndicator,
  PkMonogram,
  SectionHeading,
  Select,
  Textarea,
  TextLink,
  VisuallyHidden,
} from '@/components';

describe('Foundational Component Library Behaviour & Accessibility', () => {
  it('supports Button click, disabled, and loading states cleanly', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Submit</Button>);

    const btn = screen.getByRole('button', { name: 'Submit' });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button loading onClick={onClick}>
        Submitting
      </Button>,
    );
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('enforces rel="noopener noreferrer" on external TextLink', () => {
    render(
      <TextLink href="https://example.com" external showExternalIcon>
        External Link
      </TextLink>,
    );
    const link = screen.getByRole('link', { name: 'External Link' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('binds FormField label, Input, Textarea, Select, and error alert states accessibly', () => {
    render(
      <div>
        <FormField id="email" label="Email Address" required errorText="Invalid email">
          <Input id="email" validationState="error" aria-describedby="email-error" />
        </FormField>
        <FormField id="msg" label="Message" helperText="Minimum 20 characters">
          <Textarea id="msg" validationState="success" />
        </FormField>
        <FormField id="topic" label="Topic">
          <Select id="topic" defaultValue="design">
            <option value="design">UI/UX Design</option>
          </Select>
        </FormField>
      </div>,
    );

    const emailInput = screen.getByLabelText(/Email Address/i);
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email');
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
    expect(screen.getByLabelText('Topic')).toHaveValue('design');
  });

  it('renders PkMonogram, IconButton, Container, SectionHeading, Divider, Card, Badge, LoadingIndicator, and VisuallyHidden with Tamil Unicode support', () => {
    render(
      <Container>
        <PkMonogram size="md" />
        <IconButton aria-label="Send email" icon={<Mail size={18} strokeWidth={1.5} />} />
        <SectionHeading
          index="01"
          eyebrow="Foundations"
          title="வடிவமைப்பு அமைப்பு"
          subtitle="Reusable primitives supporting English and Tamil typography."
        />
        <Divider />
        <Card interactive>
          <Badge tone="emerald">தமிழ்</Badge>
          <LoadingIndicator showLabel label="Loading state" />
          <VisuallyHidden>Screen reader only context</VisuallyHidden>
        </Card>
      </Container>,
    );

    expect(screen.getByRole('img', { name: 'Priyadarshini K. Monogram' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send email' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('வடிவமைப்பு அமைப்பு');
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Loading state');
    expect(screen.getByText('Screen reader only context')).toBeInTheDocument();
  });
});
