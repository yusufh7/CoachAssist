import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SAFEGUARDING } from '@/lib/safety';

type LegalSection = {
  heading: string;
  paragraphs: ReactNode[];
};

const CONTENT: Record<'privacy' | 'terms', { title: string; intro: string; sections: LegalSection[] }> = {
  privacy: {
    title: 'Privacy',
    intro: 'CoachAssist runs CoachAssist. This page explains what information the service uses and who receives it.',
    sections: [
      {
        heading: 'Your account and coaching content',
        paragraphs: [
          'If you create an account, Lovable Cloud stores your email address and sign-in details, along with the teams, training sessions and journal reflections you save so you can use them again.',
          'Your browser stores sign-in session data to keep you signed in. It also stores unfinished planning forms, anonymous drafts and unsaved block-planning work so a refresh does not lose your work.',
        ],
      },
      {
        heading: 'AI session planning',
        paragraphs: [
          'Session details you enter, such as team name, age group, player count, goals and notes, are sent through Lovable’s AI service to write or adjust your plan. Do not enter player names or other personal details in these fields.',
        ],
      },
      {
        heading: 'Shared sessions',
        paragraphs: [
          'Saved sessions are private unless you choose to share them. When you turn on sharing, anyone with the link can view that session. Turn sharing off to make it private again.',
        ],
      },
      {
        heading: 'Visitor analytics',
        paragraphs: [
          'Lovable’s analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify you.',
          <>
            Lovable collects this data for us.{' '}
            <a className="text-primary underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
              Lovable’s privacy policy
            </a>{' '}
            explains how it handles it.
          </>,
          'It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links they click.',
          'Detailed data is kept for 90 days and daily summaries for a year.',
          'We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.',
          'We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.',
        ],
      },
      {
        heading: 'How long coaching data is kept',
        paragraphs: [
          'CoachAssist has not yet confirmed how long saved sessions and account details will be kept. This section will be updated when that decision has been made.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'For questions about your data or the service, contact CoachAssist. The public contact email address is still being confirmed.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: 'CoachAssist provides the CoachAssist service. By using it, you agree to use the coaching guidance responsibly.',
    sections: [
      {
        heading: 'Coaching guidance',
        paragraphs: [
          'CoachAssist gives football coaching suggestions. AI-written plans can contain mistakes, so check every practice and adapt it to your players, facilities and conditions before you use it.',
          SAFEGUARDING,
          'CoachAssist is not endorsed by The FA, UEFA or any governing body.',
        ],
      },
      {
        heading: 'Your account and content',
        paragraphs: [
          'Keep your sign-in details secure. Do not put player names or other personal details into planning notes or AI prompts.',
          'A session you share can be viewed by anyone with its link. Check the contents before sharing and turn sharing off when it is no longer needed.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'For questions about the service, contact CoachAssist. The public contact email address is still being confirmed.',
        ],
      },
    ],
  },
};

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const content = CONTENT[kind];
  return (
    <main className="max-w-2xl mx-auto px-5 py-12 space-y-8">
      <Link to="/" className="inline-block text-sm text-primary underline py-2">Back to home</Link>
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{content.title}</h1>
        <p className="text-muted-foreground leading-relaxed">{content.intro}</p>
      </div>
      {content.sections.map((section) => (
        <section key={section.heading} className="space-y-3" aria-labelledby={`${kind}-${section.heading.toLowerCase().replaceAll(' ', '-')}`}>
          <h2 id={`${kind}-${section.heading.toLowerCase().replaceAll(' ', '-')}`} className="text-xl font-semibold">{section.heading}</h2>
          {section.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-muted-foreground leading-relaxed">{paragraph}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
