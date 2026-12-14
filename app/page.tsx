'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CapabilitiesBand } from '../components/CapabilitiesBand';

type ChatMessage = {
  bot: boolean;
  text: string;
};

type Lead = {
  name: string;
  ini: string;
  src: string;
  score: number;
  status: 'Hot' | 'Warm' | 'Nurture' | 'New';
  bg: string;
};

const CLIENTS = [
  'Robins Estates',
  'Spotlight GB',
  'Sarivaa Esthetics',
  'Homestead Development',
  'Door Realty',
  'Robins Estates',
  'Spotlight GB',
  'Sarivaa Esthetics',
  'Homestead Development',
  'Door Realty',
];

const BIG_TEXT = [
  '60s RESPONSE',
  '80% LESS MANUAL WORK',
  '3.2x AVG ROI',
  '50+ CLIENTS',
  '60s RESPONSE',
  '80% LESS MANUAL WORK',
  '3.2x AVG ROI',
  '50+ CLIENTS',
];

const SVC_MENU = [
  { num: '01', name: 'AI Automation', sub: '' },
  { num: '02', name: 'App Development', sub: '' },
  { num: '03', name: 'Web Development', sub: '' },
  { num: '04', name: 'Creative & Branding', sub: '' },
  { num: '05', name: 'Digital Marketing', sub: '' },
  { num: '06', name: 'Partner With Us', sub: '' },
  { num: '07', name: 'E-commerce Marketing', sub: 'Amazon, eBay, TikTok Shop, Shopify' },
];

const SVCS_BASE = [
  [
    'AI',
    'AI Automation',
    'n8n, Make and Zapier workflows, AI chatbots, voice agents and CRM automation that take repetitive work off your team.',
    'M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  ],
  [
    'APPS',
    'App Development',
    'iOS, Android and Flutter apps with a tested MVP in about six weeks and store launch handled.',
    'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  ],
  [
    'WEB',
    'Web Development',
    'Fast WordPress, Shopify and Next.js sites built to rank and turn traffic into enquiries.',
    'M3 4h18v16H3zM3 9h18M7 6.5h.01M10 6.5h.01',
  ],
  [
    'BRAND',
    'Creative & Branding',
    'Strategy, identity, UI/UX and motion from one team, so every touchpoint sells the same promise.',
    'M12 2.5l7 7.5-7 11.5-7-11.5zM12 2.5V11M10 12.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  ],
  [
    'GROWTH',
    'Digital Marketing',
    'SEO plus Google, Meta and LinkedIn ads, built around cost per lead and tracked to revenue.',
    'M3 17.5 9 11.5l4 4 8-8M15 7.5h6v6',
  ],
  [
    'PARTNERS',
    'Partner With Us',
    'Web, AI and marketing delivered under your agency brand. NDA first, your name on every file.',
    'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  ],
  [
    'COMMERCE',
    'E-commerce Marketing',
    'Amazon, eBay, TikTok Shop and Shopify stores set up, optimised and advertised to sell more.',
    'M5 8h14l-1.2 12H6.2zM9 8V6.5a3 3 0 0 1 6 0V8M9.5 12h.01M14.5 12h.01',
  ],
].map((x, i) => ({
  num: (i < 9 ? '0' : '') + (i + 1),
  tag: x[0],
  name: x[1],
  desc: x[2],
  icon: x[3],
}));

const SVCS = SVCS_BASE.concat(SVCS_BASE);

const STEP_NAMES = [
  'New Meta lead captured',
  'AI agent calling the lead',
  'Scored and synced to CRM',
  'WhatsApp follow-up sent',
  'Viewing booked in calendar',
  'Report sent to your team',
];

const REPLIES: Record<string, string> = {
  cost: 'Every project is fixed scope and fixed price. Share your goals and we will send a range within 24 hours.',
  demo: 'Done. Pick a slot and you will get a calendar invite instantly.',
  wl: 'Yes. NDA first, your brand on everything, and we never contact your client.',
};

const QUICK_DATA: [string, string][] = [
  ['cost', 'What does it cost?'],
  ['demo', 'Book a demo'],
  ['wl', 'Do you work white-label?'],
];

const LEADS: Lead[] = [
  { name: 'Sarah Khan', ini: 'SK', src: 'Meta Ads', score: 92, status: 'Hot', bg: '#DBF5F7' },
  { name: 'James Miller', ini: 'JM', src: 'Website form', score: 78, status: 'Warm', bg: '#C3F1EA' },
  { name: 'Aisha Rahman', ini: 'AR', src: 'WhatsApp', score: 64, status: 'Nurture', bg: '#CAF2F0' },
  { name: 'Tom Becker', ini: 'TB', src: 'Google Ads', score: 88, status: 'Hot', bg: '#C9F2F1' },
  { name: 'Lina Park', ini: 'LP', src: 'Referral', score: 45, status: 'New', bg: '#DEF7F7' },
];

const PILL_COLORS: Record<Lead['status'], { background: string; color: string }> = {
  Hot: { background: '#DCFCE7', color: '#14532D' },
  Warm: { background: '#FEF3C7', color: '#78350F' },
  Nurture: { background: '#E0E7FF', color: '#312E81' },
  New: { background: '#E0F2FE', color: '#0C4A6E' },
};

const CHART_DATA = {
  google: [32, 40, 36, 48, 44, 58, 52, 64, 60, 72, 70, 84],
  meta: [28, 30, 42, 38, 50, 46, 60, 55, 68, 74, 80, 88],
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const CS_DATA = [
  {
    name: 'Robins Estates',
    industry: 'Real estate · UK',
    title: 'AI Email Qualification and Viewing Booking',
    desc: "AI reads every inbound email, qualifies the lead and books the viewing straight into the right rep's calendar.",
    metrics: [
      ['12', 'Viewings booked on day one'],
      ['[METRIC]', '[Response time]'],
      ['[METRIC]', '[Hours saved / week]'],
    ],
    img: '/images/case-robins-estates.jpg',
  },
  {
    name: 'Spotlight GB',
    industry: 'Marketing agency',
    title: 'Instant AI Calling for Every New Lead',
    desc: 'Facebook and website leads trigger an instant AI call, then nurture over SMS, email and WhatsApp.',
    metrics: [
      ['60s', 'Form submit to live call'],
      ['3', 'Nurture channels'],
      ['[METRIC]', '[Contact rate]'],
    ],
    img: '/images/case-spotlight-gb.jpg',
  },
  {
    name: 'Sarivaa Esthetics',
    industry: 'Beauty & aesthetics',
    title: 'Ad Lead Tracking and Automated Follow-Up',
    desc: 'Every Facebook ad inquiry lands in the CRM with automated follow-up and seasonal booking campaigns.',
    metrics: [
      ['100%', 'Ad leads tracked'],
      ['[METRIC]', '[Bookings]'],
      ['[METRIC]', '[Hours saved]'],
    ],
    img: '/images/case-sarivaa-esthetics.jpg',
  },
  {
    name: 'Homestead Development',
    industry: 'Real estate',
    title: 'AI Chatbots, Calling and Live Transfers',
    desc: 'Chatbots qualify site visitors, AI calls book appointments, and high-intent leads go straight to a rep.',
    metrics: [
      ['Live', 'Hot-lead transfers'],
      ['[METRIC]', '[Appointments]'],
      ['[METRIC]', '[Response time]'],
    ],
    img: '/images/case-homestead-development.jpg',
  },
  {
    name: 'Door Realty',
    industry: 'Real estate brokerage',
    title: 'One Pipeline for Every Lead Source',
    desc: 'Facebook, website and email inquiries captured, qualified and nurtured without any admin work.',
    metrics: [
      ['3', 'Lead sources, one pipeline'],
      ['[METRIC]', '[Qualified leads]'],
      ['[METRIC]', '[Hours saved]'],
    ],
    img: '/images/case-door-realty.jpg',
  },
];

const INT_ROW_1 = (() => {
  const r = ['n8n', 'GoHighLevel', 'HubSpot', 'Salesforce', 'Pipedrive', 'Zapier', 'Make', 'Airtable'].map((n) => ({
    name: n,
    ini: n.slice(0, 2),
  }));
  return r.concat(r, r);
})();

const INT_ROW_2 = (() => {
  const r = ['WhatsApp', 'Meta', 'Twilio', 'Gmail', 'Outlook', 'Slack', 'Telegram', 'Intercom'].map((n) => ({
    name: n,
    ini: n.slice(0, 2),
  }));
  return r.concat(r, r);
})();

const INT_ROW_3 = (() => {
  const r = ['Shopify', 'Stripe', 'Calendly', 'Google Calendar', 'Google Sheets', 'Mailchimp', 'Zendesk', 'Notion'].map(
    (n) => ({ name: n, ini: n.slice(0, 2) })
  );
  return r.concat(r, r);
})();

const FAQ_SETS: Record<string, { q: string; a: string }[]> = {
  services: [
    {
      q: 'What does NxTechNova actually do?',
      a: 'We build AI automation, websites and mobile apps, and run digital marketing, all from one team on one roadmap. Hire us for one service or connect them all.',
    },
    {
      q: 'Do you work with B2B and B2C businesses?',
      a: 'Yes. We build for B2B and B2C brands, from local businesses to scaling startups, and deliver white-label work for agencies.',
    },
    {
      q: 'Will it work with the tools we already use?',
      a: 'Yes. We connect to your existing CRM, inbox, WhatsApp, calendar and ad accounts. No migration and no rip-and-replace.',
    },
    {
      q: 'Do you work white-label for agencies?',
      a: 'Yes. We sign an NDA before the brief, keep our name off every file and report, and never contact your client unless you bring us in.',
    },
  ],
  process: [
    {
      q: 'How quickly will we see results?',
      a: 'Discovery takes a week. Most automation builds go live within a few weeks, websites in four to eight, and app MVPs in about six. Most clients see measurable results inside 90 days.',
    },
    {
      q: 'Do we need technical knowledge to work with you?',
      a: 'No. We handle strategy, setup, integrations, testing and launch, and walk your team through everything we build.',
    },
    {
      q: 'How do we stay updated during the project?',
      a: 'You get weekly demos on a live staging link and progress updates in the channel you prefer, so you never wait to see where things stand.',
    },
    {
      q: 'What happens after launch?',
      a: 'Every project includes 30 days of post-launch support. After that, the same team can stay on to optimise and scale what we built.',
    },
  ],
  pricing: [
    {
      q: 'How is pricing structured?',
      a: 'Fixed scope and fixed price, agreed before kickoff. No hourly billing and no surprise invoices.',
    },
    {
      q: 'How do payments work?',
      a: 'We take 50% upfront and the remaining 50% after delivery, on every project.',
    },
    {
      q: 'What is included in the price?',
      a: 'The agreed scope, QA and documentation, plus 30 days of post-launch support.',
    },
    {
      q: 'Do you sign an NDA, and who owns the work?',
      a: 'Yes. We sign an NDA on day one, and you keep full ownership of all code, files and accounts.',
    },
  ],
};

const FAQ_TAB_DEFS: [string, string, string][] = [
  ['services', 'Services', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
  ['process', 'Process & Support', 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM12 6v6l4 2'],
  ['pricing', 'Pricing & Payments', 'M3 6h18v12H3zM3 10h18M7 15h4'],
];

export default function HomePage() {
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState('');
  const [faqTab, setFaqTab] = useState('services');
  const [pkg, setPkg] = useState<'ai' | 'web'>('ai');
  const [cs, setCs] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [svcMenuOpen, setSvcMenuOpen] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [msgs, setMsgs] = useState<ChatMessage[]>([
    { bot: true, text: 'Hi, I am Nova from NxTechNova. How can I help?' },
  ]);
  const [typing, setTyping] = useState(false);
  const [lead, setLead] = useState(0);
  const [channel, setChannel] = useState<'google' | 'meta'>('google');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setStep((s) => (s + 1) % 6);
    }, 1400);
    return () => clearInterval(t);
  }, [playing]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    const root = document.documentElement;
    let raf = 0;
    let px = 0;
    let py = 0;
    const onPointerMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty('--nx-cx', `${px}px`);
        root.style.setProperty('--nx-cy', `${py}px`);
        root.style.setProperty('--nx-mx', (px / window.innerWidth).toFixed(3));
        root.style.setProperty('--nx-my', (py / window.innerHeight).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  const nodeStyle = (i: number): React.CSSProperties => {
    const base: React.CSSProperties = {
      width: '52px',
      height: '52px',
      borderRadius: '15px',
      display: 'grid',
      placeItems: 'center',
      transition: 'all .45s cubic-bezier(.2,.7,.2,1)',
    };
    if (i === step) {
      return {
        ...base,
        backgroundColor: '#8EA6A3',
        backgroundImage: 'radial-gradient(ellipse 70% 55% at 50% 34%, #B5C3C1 0%, #8EA6A3 55%, #779592 100%)',
        boxShadow: '0 0 0 5px rgba(142,166,163,.28), 0 14px 24px -10px rgba(3,27,24,.45)',
        transform: 'translateY(-3px) scale(1.08)',
      };
    }
    if (i < step) {
      return { ...base, background: '#1D3D3A' };
    }
    return {
      ...base,
      backgroundColor: '#8EA6A3',
      backgroundImage: 'radial-gradient(ellipse 70% 55% at 50% 34%, #B5C3C1 0%, #8EA6A3 55%, #779592 100%)',
    };
  };

  const ask = (key: string, label: string) => {
    if (typing) return;
    setMsgs((prev) => [...prev, { bot: false, text: label }]);
    setTyping(true);
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      setMsgs((prev) => [...prev, { bot: true, text: REPLIES[key] }]);
      setTyping(false);
    }, 950);
  };

  const resetChat = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setMsgs([{ bot: true, text: 'Hi, I am Nova from NxTechNova. How can I help?' }]);
    setTyping(false);
  };

  const L = LEADS.length;
  const cur = LEADS[lead];
  const pv = LEADS[(lead + L - 1) % L];
  const nx = LEADS[(lead + 1) % L];

  const avStyle = (l: Lead, size: number): React.CSSProperties => ({
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    background: l.bg,
    color: '#031B18',
    display: 'grid',
    placeItems: 'center',
    fontFamily: "'Clash Display', 'Geist', sans-serif",
    fontWeight: 600,
    fontSize: `${Math.round(size / 2.8)}px`,
  });

  const grad =
    channel === 'google'
      ? 'linear-gradient(180deg, #289C91, #0D5652)'
      : 'linear-gradient(180deg, #1C7265, #7FD6CB)';

  const bars = CHART_DATA[channel].map((v, i) => ({
    height: `${v}%`,
    background: grad,
    tip: `${MONTHS[i]} · $${(v * 0.15).toFixed(1)}k revenue`,
  }));

  const tabStyle = (on: boolean): React.CSSProperties => ({
    minHeight: '34px',
    padding: '0 14px',
    borderRadius: '999px',
    border: 0,
    fontSize: '12px',
    fontWeight: 500,
    fontFamily: 'Geist, sans-serif',
    cursor: 'pointer',
    transition: 'all .25s ease',
    background: on ? '#031B18' : 'transparent',
    color: on ? '#FFFFFF' : '#3E5452',
  });

  const isDesk = device === 'desktop';
  const speedScore = isDesk ? 98 : 96;

  const CS_COUNT = CS_DATA.length;
  const csGo = (i: number) => setCs((i + CS_COUNT) % CS_COUNT);

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const rawName = String(formData.get('name') || '').trim();
    const nm = rawName ? rawName.split(' ')[0] : 'there';
    setSent(true);
    setSentName(nm);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
    } catch {
      // Keep UI confirmation state even if offline
    }
  };

  const hideBrokenImg = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.visibility = 'hidden';
  };

  const faqs = FAQ_SETS[faqTab] || FAQ_SETS.services;

  return (
    <div id="dc-root">
      <div style={{ width: '100%', background: '#F0F5F5', overflowX: 'clip' }}>
        <div className="nx-progress" aria-hidden="true" />
        <div className="nx-cursor" aria-hidden="true" />

        {/* NAV + HERO */}
        <nav
          aria-label="Main"
          style={{
            position: 'fixed',
            top: '18px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <a
            href="#top"
            aria-label="NxTechNova home"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(20,56,52,.55)',
              WebkitBackdropFilter: 'blur(14px)',
              backdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,.28)',
              display: 'grid',
              placeItems: 'center',
              color: '#FFFFFF',
              fontFamily: "'Clash Display', 'Geist', sans-serif",
              fontWeight: 700,
              fontSize: '16px',
              textDecoration: 'none',
            }}
          >
            Nx
          </a>
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px',
              borderRadius: '999px',
              background: 'rgba(20,56,52,.55)',
              WebkitBackdropFilter: 'blur(14px)',
              backdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,.28)',
            }}
          >
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="nx-menu"
              style={{
                height: '44px',
                padding: '0 18px',
                border: 0,
                borderRadius: '999px',
                background: 'transparent',
                color: '#FFFFFF',
                fontSize: '15px',
                fontFamily: 'Geist, sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                cursor: 'pointer',
              }}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 9h16M4 15h16" />
              </svg>
              Menu
            </button>
            <a
              href="#contact"
              className="nx-book"
              style={{
                height: '44px',
                padding: '0 24px',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#031B18',
                display: 'flex',
                alignItems: 'center',
                fontSize: '15px',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              Book a call
            </a>
            {menuOpen && (
              <div
                id="nx-menu"
                className="nx-up"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 10px)',
                  left: '50%',
                  marginLeft: 'calc(min(320px, 100vw - 32px) / -2)',
                  width: 'min(320px, calc(100vw - 32px))',
                  boxSizing: 'border-box',
                  maxHeight: 'calc(100vh - 110px)',
                  overflowY: 'auto',
                  padding: '8px',
                  borderRadius: '22px',
                  background: 'rgba(6,41,37,.92)',
                  WebkitBackdropFilter: 'blur(16px)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  animationDuration: '.35s',
                }}
              >
                <a
                  href="#about"
                  onClick={() => setMenuOpen(false)}
                  className="nx-menulink"
                  style={{
                    minHeight: '44px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    textDecoration: 'none',
                  }}
                >
                  About
                  <span aria-hidden="true" style={{ color: '#839D9B' }}>
                    →
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setSvcMenuOpen((o) => !o)}
                  aria-expanded={svcMenuOpen}
                  aria-controls="nx-svcmenu"
                  className="nx-menulink"
                  style={{
                    minHeight: '44px',
                    padding: '0 14px',
                    border: 0,
                    borderRadius: '14px',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontFamily: 'Geist, sans-serif',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  Services
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#839D9B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transition: 'transform .25s ease',
                      transform: `rotate(${svcMenuOpen ? '180' : '0'}deg)`,
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {svcMenuOpen && (
                  <div
                    id="nx-svcmenu"
                    className="nx-up"
                    style={{
                      margin: '2px 0 6px',
                      padding: '6px',
                      borderRadius: '16px',
                      background: 'rgba(255,255,255,.06)',
                      display: 'flex',
                      flexDirection: 'column',
                      animationDuration: '.3s',
                    }}
                  >
                    {SVC_MENU.map((m) => (
                      <a
                        key={m.num}
                        href="#our-services"
                        onClick={() => setMenuOpen(false)}
                        className="nx-menulink"
                        style={{
                          minHeight: '40px',
                          padding: '0 10px',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          color: '#E4ECEB',
                          fontSize: '14px',
                          textDecoration: 'none',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'Geist Mono', monospace",
                            fontSize: '11px',
                            color: '#7FD6CB',
                          }}
                        >
                          {m.num}
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                          {m.name}
                          {m.sub ? (
                            <span style={{ fontSize: '11px', color: '#839D9B' }}>{m.sub}</span>
                          ) : null}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
                <a
                  href="#work"
                  onClick={() => setMenuOpen(false)}
                  className="nx-menulink"
                  style={{
                    minHeight: '44px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    textDecoration: 'none',
                  }}
                >
                  Case Study
                  <span aria-hidden="true" style={{ color: '#839D9B' }}>
                    →
                  </span>
                </a>
                <a
                  href="/blog"
                  onClick={() => setMenuOpen(false)}
                  className="nx-menulink"
                  style={{
                    minHeight: '44px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    textDecoration: 'none',
                  }}
                >
                  Blog
                  <span aria-hidden="true" style={{ color: '#839D9B' }}>
                    →
                  </span>
                </a>
                <a
                  href="/careers"
                  onClick={() => setMenuOpen(false)}
                  className="nx-menulink"
                  style={{
                    minHeight: '44px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    textDecoration: 'none',
                  }}
                >
                  Career
                  <span aria-hidden="true" style={{ color: '#839D9B' }}>
                    →
                  </span>
                </a>
              </div>
            )}
          </div>
        </nav>

        <section
          id="top"
          style={{
            position: 'relative',
            minHeight: '920px',
            backgroundColor: '#8EA6A3',
            backgroundImage:
              'radial-gradient(ellipse 70% 55% at 50% 34%, #B5C3C1 0%, #8EA6A3 55%, #779592 100%)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            className="nx-parallax"
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '40px',
              left: '50%',
              width: '720px',
              height: '900px',
              marginLeft: '-360px',
              pointerEvents: 'none',
            }}
          >
            <div className="nx-sway" style={{ position: 'absolute', inset: 0 }}>
              {[
                { top: '20px', w: '340px', h: '210px', ml: '-170px', delay: '-0.00s' },
                { top: '115px', w: '480px', h: '230px', ml: '-240px', delay: '-0.85s' },
                { top: '225px', w: '600px', h: '250px', ml: '-300px', delay: '-1.70s' },
                { top: '345px', w: '660px', h: '260px', ml: '-330px', delay: '-2.55s' },
                { top: '470px', w: '610px', h: '250px', ml: '-305px', delay: '-3.40s' },
                { top: '585px', w: '480px', h: '230px', ml: '-240px', delay: '-4.25s' },
                { top: '690px', w: '330px', h: '200px', ml: '-165px', delay: '-5.10s' },
              ].map((d, idx) => (
                <div
                  key={idx}
                  className="nx-twist"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: d.top,
                    width: d.w,
                    height: d.h,
                    marginLeft: d.ml,
                    borderRadius: '50%',
                    background:
                      'radial-gradient(ellipse 42% 32% at 36% 26%, rgba(255,255,255,.34) 0%, transparent 62%), radial-gradient(ellipse at 50% 55%, #1E3D3A 0%, #031A18 55%, #010A09 100%)',
                    boxShadow:
                      '0 40px 60px -32px rgba(0,0,0,.6), inset 0 -26px 44px rgba(0,0,0,.65), inset 0 10px 26px rgba(255,255,255,.09)',
                    animationDelay: d.delay,
                  }}
                />
              ))}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '300px 24px 0',
              maxWidth: '1000px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <h1
              className="nx-up nx-shine"
              style={{
                margin: '20px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(46px, 6.4vw, 92px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
                background:
                  'linear-gradient(90deg, #C2F0F1 0%, #CFF1F4 28%, #BDF0E8 52%, #CAF3F1 76%, #BAEFEE 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 4px 24px rgba(0,0,0,.35))',
                animationDelay: '.08s',
              }}
            >
              Growth Systems That
              <br />
              Work While You Sleep
            </h1>
            <p
              className="nx-up"
              style={{
                margin: '22px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#FFFFFF',
                animationDelay: '.16s',
              }}
            >
              We build the automation, software and marketing most companies buy from four separate
              agencies. One team. One invoice. One roadmap.
            </p>
            <div
              className="nx-up"
              style={{
                marginTop: '34px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px',
                animationDelay: '.24s',
              }}
            >
              <a
                href="#contact"
                style={{
                  height: '54px',
                  padding: '0 8px 0 22px',
                  borderRadius: '999px',
                  background: 'rgba(3,27,24,.82)',
                  border: '1px solid rgba(255,255,255,.4)',
                  boxShadow: '0 0 0 3px rgba(194,240,241,.18)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '14px',
                  fontSize: '15px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                Book a free strategy call
                <span
                  aria-hidden="true"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,.14)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  →
                </span>
              </a>
              <a
                href="#work"
                style={{
                  height: '54px',
                  padding: '0 22px 0 8px',
                  borderRadius: '999px',
                  background: 'rgba(98,128,125,.6)',
                  WebkitBackdropFilter: 'blur(12px)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '15px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span aria-hidden="true" style={{ display: 'flex' }}>
                  <img
                    src="/images/avatar-1.jpg"
                    alt=""
                    onError={hideBrokenImg}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #7F9B98',
                    }}
                  />
                  <img
                    src="/images/avatar-2.jpg"
                    alt=""
                    onError={hideBrokenImg}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #7F9B98',
                      marginLeft: '-12px',
                    }}
                  />
                  <img
                    src="/images/avatar-3.jpg"
                    alt=""
                    onError={hideBrokenImg}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #7F9B98',
                      marginLeft: '-12px',
                    }}
                  />
                </span>
                Work with us
              </a>
            </div>
            <p
              className="nx-up"
              style={{
                margin: '26px 0 0',
                fontSize: '13px',
                color: '#FFFFFF',
                opacity: 0.9,
                animationDelay: '.32s',
              }}
            >
              50+ clients since 2024 · Clutch Top AI Automation Company 2025
            </p>
          </div>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: '240px',
              background: 'linear-gradient(180deg, rgba(240,245,245,0) 0%, #F0F5F5 100%)',
              zIndex: 1,
            }}
          />
        </section>

        {/* LOGO CAROUSEL */}
        <section aria-label="Clients" style={{ padding: '56px 0 0', overflow: 'hidden' }}>
          <p
            style={{
              margin: 0,
              textAlign: 'center',
              fontSize: '13px',
              fontWeight: 500,
              color: '#3E5452',
            }}
          >
            Powering the workflows behind growing teams in the UK, US and Middle East
          </p>
          <div
            style={{
              marginTop: '26px',
              overflow: 'hidden',
              WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
              maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
            }}
          >
            <div
              className="nx-marq"
              style={{
                display: 'flex',
                width: 'max-content',
                alignItems: 'center',
                gap: '72px',
                paddingLeft: '72px',
              }}
            >
              {CLIENTS.map((c, i) => (
                <span
                  key={i}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    whiteSpace: 'nowrap',
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontSize: '21px',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: '#1D3D3A',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '6px',
                      background: '#1D3D3A',
                    }}
                  />
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 001 WHO WE ARE */}
        <section
          id="about"
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '96px 24px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              marginTop: '26px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'left',
            }}
          >
            <div aria-hidden="true" style={{ display: 'flex' }}>
              <img
                src="/images/about-avatar-1.jpg"
                alt=""
                onError={hideBrokenImg}
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #F0F5F5',
                }}
              />
              <img
                src="/images/about-avatar-2.jpg"
                alt=""
                onError={hideBrokenImg}
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #F0F5F5',
                  marginLeft: '-14px',
                }}
              />
              <img
                src="/images/about-avatar-3.jpg"
                alt=""
                onError={hideBrokenImg}
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #F0F5F5',
                  marginLeft: '-14px',
                }}
              />
              <img
                src="/images/about-avatar-4.jpg"
                alt=""
                onError={hideBrokenImg}
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #F0F5F5',
                  marginLeft: '-14px',
                }}
              />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontSize: '20px',
                    fontWeight: 600,
                  }}
                >
                  [4.9]
                </span>
                <span role="img" aria-label="5 out of 5 stars" style={{ display: 'inline-flex', gap: '2px' }}>
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg key={s} aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="#F5A623">
                      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    </svg>
                  ))}
                </span>
              </div>
              <div style={{ fontSize: '15px', color: '#1D3D3A', marginTop: '2px' }}>
                Trusted by growing teams on Clutch
              </div>
            </div>
          </div>

          <p
            style={{
              margin: '24px 0 0',
              maxWidth: '820px',
              fontFamily: "'Clash Display', 'Geist', sans-serif",
              fontSize: 'clamp(24px, 2.8vw, 36px)',
              lineHeight: 1.22,
              letterSpacing: '-0.025em',
              fontWeight: 500,
            }}
          >
            We help SMBs and agencies replace manual follow-up, slow websites{' '}
            <span style={{ color: '#839D9B' }}>
              and scattered vendors with one connected system that keeps working after launch.
            </span>
          </p>

          <div
            style={{
              marginTop: '26px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            {['AI Automation', 'Web & Apps', 'Growth Marketing'].map((pill) => (
              <span
                key={pill}
                style={{
                  padding: '11px 22px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(3,27,24,.08)',
                  boxShadow: 'inset 0 -2px 6px rgba(3,27,24,.06), 0 2px 6px rgba(3,27,24,.05)',
                  fontSize: '15px',
                  fontWeight: 500,
                }}
              >
                {pill}
              </span>
            ))}
          </div>
        </section>

        {/* VIDEO + BACKGROUND TEXT CAROUSEL */}
        <section style={{ position: 'relative', padding: '64px 0 24px', overflow: 'hidden' }}>
          <div
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', pointerEvents: 'none' }}
          >
            <div
              className="nx-marq-slow"
              style={{
                display: 'flex',
                width: 'max-content',
                gap: '72px',
                paddingLeft: '72px',
                whiteSpace: 'nowrap',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(90px, 13vw, 190px)',
                lineHeight: 1,
                letterSpacing: '-0.03em',
                color: '#CFD8D7',
              }}
            >
              {BIG_TEXT.map((b, i) => (
                <span key={i}>{b}</span>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', maxWidth: '580px', margin: '0 auto', padding: '0 24px', perspective: '1400px' }}>
            <button
              type="button"
              className="nx-vid"
              aria-label="Play NxTechNova intro video"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '16 / 11',
                border: 0,
                padding: 0,
                borderRadius: '36px',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
                background: '#1D3D3A',
                backgroundImage: 'radial-gradient(circle at 30% 30%, #516B69 0%, #123633 70%)',
              }}
            >
              <img
                src="/images/intro-video-cover.jpg"
                alt=""
                onError={hideBrokenImg}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,.35), rgba(0,0,0,.05) 60%)',
                }}
              />
              <span aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                >
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </span>
            </button>
          </div>
        </section>

        {/* STATS REEL */}
        <section
          className="nx-reelwrap"
          aria-label="Results in numbers"
          style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 0' }}
        >
          <div className="nx-reelstage" aria-hidden="true">
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <span style={{ width: '1px', height: '40px', background: 'linear-gradient(180deg, transparent, #ABBAB9)' }} />
            </div>
            <div style={{ position: 'relative', height: '440px', overflow: 'hidden' }}>
              {[
                { val: '3.2x', lbl: 'average client ROI', range: 'contain 0% contain 25%', last: false },
                { val: '60s', lbl: 'from form submit to a live AI call', range: 'contain 25% contain 50%', last: false },
                { val: '80%', lbl: 'of manual ops work removed', range: 'contain 50% contain 75%', last: false },
                { val: '98%', lbl: 'client retention', range: 'contain 75% contain 100%', last: true },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className={s.last ? 'nx-stat nx-stat-last' : 'nx-stat'}
                  style={
                    {
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '14px',
                      animationRange: s.range,
                    } as React.CSSProperties
                  }
                >
                  <span
                    style={{
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontWeight: 600,
                      fontSize: 'clamp(88px, 13vw, 168px)',
                      lineHeight: 1,
                      letterSpacing: '-0.03em',
                      background: 'linear-gradient(90deg, #92A8A6 0%, #425A57 45%, #031B18 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                      padding: '0 .06em',
                    }}
                  >
                    {s.val}
                  </span>
                  <span style={{ fontSize: '17px', color: '#3E5452' }}>{s.lbl}</span>
                </div>
              ))}
            </div>
          </div>
          <ul
            className="nx-statgrid"
            style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              borderTop: '1px solid rgba(3,27,24,.1)',
            }}
          >
            {[
              ['3.2x', 'average client ROI'],
              ['60s', 'from form submit to a live AI call'],
              ['80%', 'of manual ops work removed'],
              ['98%', 'client retention'],
            ].map(([val, lbl], idx) => (
              <li key={idx} style={{ padding: '28px 20px 0 0' }}>
                <div
                  style={{
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontSize: '56px',
                    fontWeight: 600,
                    letterSpacing: '-0.04em',
                    color: '#031B18',
                  }}
                >
                  {val}
                </div>
                <div style={{ marginTop: '6px', fontSize: '14px', color: '#3E5452' }}>{lbl}</div>
              </li>
            ))}
          </ul>
        </section>

        {/* 002 WHY */}
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '128px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              Why NxTechNova?
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#425A57',
              }}
            >
              One team builds your automation, software and marketing, so you stop juggling four agencies and start seeing results.
            </p>
          </div>

          <div style={{ marginTop: '56px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            <article
              className="nx-card"
              style={{
                flex: '1 1 300px',
                minWidth: 0,
                background: '#E8EFEF',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '48px',
                padding: '14px 14px 36px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  borderRadius: '40px',
                  backgroundColor: '#092C29',
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,.1) 1px, transparent 1.3px), radial-gradient(circle at 50% 45%, #354947 0%, #052723 72%)',
                  backgroundSize: '14px 14px, 100% 100%',
                  position: 'relative',
                  display: 'grid',
                  placeItems: 'center',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="nx-glow"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    width: '220px',
                    height: '220px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,.2), transparent 68%)',
                  }}
                />
                <div
                  className="nx-float"
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    width: '136px',
                    height: '136px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,.12)',
                    background: 'rgba(255,255,255,.04)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '114px',
                      height: '114px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 25%, #F2F6F6 0%, #B1C0BE 45%, #5B7775 100%)',
                      boxShadow:
                        'inset 0 2px 6px rgba(255,255,255,.75), inset 0 -12px 22px rgba(0,0,0,.35), 0 14px 32px rgba(0,0,0,.5)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M6.4 6.4 9.9 9.9M17.6 6.4l-3.5 3.5M6.4 17.6l3.5-3.5M17.6 17.6l-3.5-3.5" />
                      <circle cx="12" cy="12" r="3.2" fill="#FFFFFF" />
                      <circle cx="5" cy="5" r="2" fill="#FFFFFF" />
                      <circle cx="19" cy="5" r="2" fill="#FFFFFF" />
                      <circle cx="5" cy="19" r="2" fill="#FFFFFF" />
                      <circle cx="19" cy="19" r="2" fill="#FFFFFF" />
                    </svg>
                  </div>
                </div>
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '9px 12px 7px',
                    borderRadius: '12px 12px 0 0',
                    background: '#334644',
                    color: '#FFFFFF',
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontSize: '15px',
                    fontWeight: 500,
                  }}
                >
                  01
                </span>
              </div>
              <h3
                style={{
                  margin: '28px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontSize: '22px',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                }}
              >
                One Team, Zero Handoffs
              </h3>
              <p
                style={{
                  margin: '10px 0 0',
                  maxWidth: '280px',
                  fontSize: '15px',
                  lineHeight: 1.55,
                  color: '#425A57',
                }}
              >
                Automation, web, apps and marketing under one roof and one roadmap.
              </p>
            </article>

            <article
              className="nx-card"
              style={{
                flex: '1 1 300px',
                minWidth: 0,
                background: '#E8EFEF',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '48px',
                padding: '14px 14px 36px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  borderRadius: '40px',
                  backgroundColor: '#092C29',
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,.1) 1px, transparent 1.3px), radial-gradient(circle at 50% 45%, #354947 0%, #052723 72%)',
                  backgroundSize: '14px 14px, 100% 100%',
                  position: 'relative',
                  display: 'grid',
                  placeItems: 'center',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="nx-glow"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    width: '220px',
                    height: '220px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,.2), transparent 68%)',
                    animationDelay: '1.3s',
                  }}
                />
                <div
                  className="nx-float"
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    width: '136px',
                    height: '136px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,.12)',
                    background: 'rgba(255,255,255,.04)',
                    display: 'grid',
                    placeItems: 'center',
                    animationDelay: '.8s',
                  }}
                >
                  <div
                    style={{
                      width: '114px',
                      height: '114px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 25%, #F2F6F6 0%, #B1C0BE 45%, #5B7775 100%)',
                      boxShadow:
                        'inset 0 2px 6px rgba(255,255,255,.75), inset 0 -12px 22px rgba(0,0,0,.35), 0 14px 32px rgba(0,0,0,.5)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path
                        d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10v-6z"
                        fill="rgba(255,255,255,.18)"
                      />
                      <path d="m8.6 12 2.4 2.4 4.4-4.8" />
                    </svg>
                  </div>
                </div>
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '9px 12px 7px',
                    borderRadius: '12px 12px 0 0',
                    background: '#334644',
                    color: '#FFFFFF',
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontSize: '15px',
                    fontWeight: 500,
                  }}
                >
                  02
                </span>
              </div>
              <h3
                style={{
                  margin: '28px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontSize: '22px',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                }}
              >
                Fixed Scope, Fixed Price
              </h3>
              <p
                style={{
                  margin: '10px 0 0',
                  maxWidth: '280px',
                  fontSize: '15px',
                  lineHeight: 1.55,
                  color: '#425A57',
                }}
              >
                Timeline and cost agreed before kickoff. No hourly billing, no surprises.
              </p>
            </article>

            <article
              className="nx-card"
              style={{
                flex: '1 1 300px',
                minWidth: 0,
                background: '#E8EFEF',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '48px',
                padding: '14px 14px 36px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  borderRadius: '40px',
                  backgroundColor: '#092C29',
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,.1) 1px, transparent 1.3px), radial-gradient(circle at 50% 45%, #354947 0%, #052723 72%)',
                  backgroundSize: '14px 14px, 100% 100%',
                  position: 'relative',
                  display: 'grid',
                  placeItems: 'center',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="nx-glow"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    width: '220px',
                    height: '220px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,.2), transparent 68%)',
                    animationDelay: '2.6s',
                  }}
                />
                <div
                  className="nx-float"
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    width: '136px',
                    height: '136px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,.12)',
                    background: 'rgba(255,255,255,.04)',
                    display: 'grid',
                    placeItems: 'center',
                    animationDelay: '1.6s',
                  }}
                >
                  <div
                    style={{
                      width: '114px',
                      height: '114px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 25%, #F2F6F6 0%, #B1C0BE 45%, #5B7775 100%)',
                      boxShadow:
                        'inset 0 2px 6px rgba(255,255,255,.75), inset 0 -12px 22px rgba(0,0,0,.35), 0 14px 32px rgba(0,0,0,.5)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 17.5 9 11.5l4 4 8-8" />
                      <path d="M15 7.5h6v6" />
                    </svg>
                  </div>
                </div>
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '9px 12px 7px',
                    borderRadius: '12px 12px 0 0',
                    background: '#334644',
                    color: '#FFFFFF',
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontSize: '15px',
                    fontWeight: 500,
                  }}
                >
                  03
                </span>
              </div>
              <h3
                style={{
                  margin: '28px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontSize: '22px',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                }}
              >
                Built Around Revenue
              </h3>
              <p
                style={{
                  margin: '10px 0 0',
                  maxWidth: '280px',
                  fontSize: '15px',
                  lineHeight: 1.55,
                  color: '#425A57',
                }}
              >
                Every system is measured by booked calls and closed deals, not clicks.
              </p>
            </article>
          </div>
        </section>

        {/* SERVICES CAROUSEL */}
        <section
          id="our-services"
          style={{
            marginTop: '128px',
            backgroundColor: '#04221F',
            backgroundImage:
              'radial-gradient(ellipse 55% 75% at 12% 15%, #334745 0%, transparent 62%), radial-gradient(ellipse 50% 70% at 88% 85%, #233F3C 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 60% 10%, #173A36 0%, transparent 60%)',
            padding: '112px 0',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
                color: '#FFFFFF',
              }}
            >
              Our Services
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#B1BFBE',
              }}
            >
              Seven ways we help teams grow. Hover a card to take a closer look.
            </p>
          </div>
          <div
            className="nx-svc-wrap"
            style={{
              marginTop: '56px',
              overflow: 'hidden',
              WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
              maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
            }}
          >
            <div
              className="nx-svc-track"
              style={{ display: 'flex', width: 'max-content', gap: '14px', padding: '0 7px' }}
            >
              {SVCS.map((s, idx) => (
                <a
                  key={idx}
                  href="#contact"
                  className="nx-svc"
                  style={{
                    flex: '0 0 272px',
                    height: '360px',
                    boxSizing: 'border-box',
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    color: '#031B18',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                    <div
                      className="nx-svc-img"
                      style={{
                        borderRadius: '14px',
                        background: 'radial-gradient(circle at 30% 25%, #5F7D7A 0%, #1D3D3A 70%)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        width="40%"
                        height="40%"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d={s.icon} />
                      </svg>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: '11px',
                        color: '#3E5452',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {s.num} · {s.tag}
                    </span>
                  </div>
                  <p style={{ margin: 'auto 0 0', fontSize: '13px', lineHeight: 1.55, color: '#3E5452' }}>
                    {s.desc}
                  </p>
                  <div
                    style={{
                      marginTop: '14px',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(3,27,24,.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Clash Display', 'Geist', sans-serif",
                        fontSize: '15px',
                        fontWeight: 600,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {s.name}
                    </span>
                    <span
                      className="nx-svc-arrow"
                      aria-hidden="true"
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        border: '1px solid rgba(3,27,24,.15)',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '13px',
                        flexShrink: 0,
                      }}
                    >
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 004 CAPABILITIES BENTO */}
        <section id="services" style={{ maxWidth: '1200px', margin: '0 auto', padding: '128px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              What We Build
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#425A57',
              }}
            >
              Pick one service or connect them all. Try the cards below, they work.
            </p>
          </div>

          <div className="nx-bento" style={{ marginTop: '56px' }}>
            {/* 1 · AI WORKFLOW (tall) */}
            <article
              className="nx-tall"
              style={{
                background: '#EAF1F0',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '32px',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                minWidth: 0,
              }}
            >
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.5, color: '#4C6663' }}>
                <b style={{ color: '#031B18', fontWeight: 600 }}>AI Workflow Automation.</b> Every new lead captured,
                called, scored and booked without a human touching it.
              </p>
              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                  fontSize: '13px',
                  color: '#3E5452',
                }}
              >
                {[
                  'n8n, Make and Zapier builds',
                  'AI voice agents and lead scoring',
                  'Real-time CRM and calendar sync',
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#031B18"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px 0',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '104px',
                    height: '104px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    boxShadow: '0 12px 30px -14px rgba(3,27,24,.35)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <div
                    className="nx-spin"
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      width: '84px',
                      height: '84px',
                      borderRadius: '50%',
                      background: 'conic-gradient(#0D5652, #1C7265, #289C91, #7FD6CB, #289C91, #0D5652)',
                    }}
                  />
                  <div
                    style={{
                      position: 'relative',
                      width: '72px',
                      height: '72px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#031B18"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <circle cx="12" cy="12" r="2.6" fill="#031B18" />
                      <circle cx="12" cy="3.5" r="1.6" />
                      <circle cx="12" cy="20.5" r="1.6" />
                      <circle cx="3.5" cy="12" r="1.6" />
                      <circle cx="20.5" cy="12" r="1.6" />
                      <path d="M12 5.1v4.3M12 14.6v4.3M5.1 12h4.3M14.6 12h4.3" />
                    </svg>
                  </div>
                </div>
                <svg
                  aria-hidden="true"
                  width="100%"
                  height="40"
                  viewBox="0 0 300 40"
                  preserveAspectRatio="none"
                  style={{ display: 'block' }}
                >
                  <path
                    className="nx-dashline"
                    d="M150 0V20M50 20H250M50 20V40M150 20V40M250 20V40"
                    fill="none"
                    stroke="#ABBAB9"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <div
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    justifyItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                    <div style={nodeStyle(0)}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                        <path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '11px', color: '#3E5452' }}>Meta lead</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                    <div style={nodeStyle(1)}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '11px', color: '#3E5452' }}>AI call</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                    <div style={nodeStyle(2)}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <ellipse cx="12" cy="5" rx="8" ry="3" />
                        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '11px', color: '#3E5452' }}>CRM</span>
                  </div>
                </div>
                <svg
                  aria-hidden="true"
                  width="100%"
                  height="30"
                  viewBox="0 0 300 30"
                  preserveAspectRatio="none"
                  style={{ display: 'block' }}
                >
                  <path
                    className="nx-dashline"
                    d="M50 0V30M150 0V30M250 0V30"
                    fill="none"
                    stroke="#ABBAB9"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <div
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    justifyItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                    <div style={nodeStyle(3)}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '11px', color: '#3E5452' }}>WhatsApp</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                    <div style={nodeStyle(4)}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '11px', color: '#3E5452' }}>Calendar</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                    <div style={nodeStyle(5)}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '11px', color: '#3E5452' }}>Report</span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, minWidth: 0 }}>
                    <span
                      className="nx-live"
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#22C55E',
                        flexShrink: 0,
                      }}
                    />
                    Step {step + 1}/6 · {STEP_NAMES[step]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    style={{
                      flexShrink: 0,
                      minHeight: '36px',
                      padding: '0 14px',
                      borderRadius: '999px',
                      border: '1px solid rgba(3,27,24,.12)',
                      background: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: 500,
                      fontFamily: 'Geist, sans-serif',
                      cursor: 'pointer',
                      color: '#031B18',
                    }}
                  >
                    {playing ? 'Pause' : 'Play'}
                  </button>
                </div>
                <div aria-hidden="true" style={{ height: '5px', borderRadius: '99px', background: '#E6EEED', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      borderRadius: '99px',
                      background: 'linear-gradient(90deg, #0D5652, #289C91)',
                      transition: 'width .45s ease',
                      width: `${Math.round(((step + 1) / 6) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </article>

            {/* 2 · CHATBOT */}
            <article
              style={{
                background: '#EAF1F0',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '32px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.5, color: '#4C6663' }}>
                  <b style={{ color: '#031B18', fontWeight: 600 }}>AI Chatbots &amp; Voice Agents.</b> 24/7 replies,
                  lead qualification and booking on your site and WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Restart chat"
                  style={{
                    flexShrink: 0,
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(3,27,24,.12)',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#031B18"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
              </div>
              <div
                style={{
                  flex: 1,
                  minHeight: '168px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  gap: '8px',
                }}
              >
                {msgs.slice(-3).map((m, idx) =>
                  m.bot ? (
                    <div
                      key={idx}
                      className="nx-up"
                      style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', animationDuration: '.45s' }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          flexShrink: 0,
                          background: 'conic-gradient(#0D5652, #1C7265, #289C91, #7FD6CB, #289C91, #0D5652)',
                        }}
                      />
                      <span
                        style={{
                          maxWidth: '82%',
                          background: '#FFFFFF',
                          borderRadius: '14px 14px 14px 4px',
                          padding: '9px 12px',
                          fontSize: '13px',
                          lineHeight: 1.45,
                          color: '#031B18',
                        }}
                      >
                        {m.text}
                      </span>
                    </div>
                  ) : (
                    <div
                      key={idx}
                      className="nx-up"
                      style={{ display: 'flex', justifyContent: 'flex-end', animationDuration: '.45s' }}
                    >
                      <span
                        style={{
                          maxWidth: '82%',
                          background: '#031B18',
                          color: '#FFFFFF',
                          borderRadius: '14px 14px 4px 14px',
                          padding: '9px 12px',
                          fontSize: '13px',
                          lineHeight: 1.45,
                        }}
                      >
                        {m.text}
                      </span>
                    </div>
                  )
                )}
                {typing && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: 'conic-gradient(#0D5652, #1C7265, #289C91, #7FD6CB, #289C91, #0D5652)',
                      }}
                    />
                    <span style={{ display: 'flex', gap: '4px', background: '#FFFFFF', borderRadius: '14px', padding: '12px 14px' }}>
                      <span className="nx-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#031B18' }} />
                      <span className="nx-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#031B18', animationDelay: '.2s' }} />
                      <span className="nx-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#031B18', animationDelay: '.4s' }} />
                    </span>
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {QUICK_DATA.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className="nx-chip"
                    onClick={() => ask(key, label)}
                    style={{
                      minHeight: '36px',
                      padding: '0 12px',
                      borderRadius: '999px',
                      border: '1px solid rgba(3,27,24,.12)',
                      background: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: 500,
                      fontFamily: 'Geist, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </article>

            {/* 3 · CRM */}
            <article
              style={{
                background: '#EAF1F0',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '32px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                minWidth: 0,
                overflow: 'hidden',
              }}
            >
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.5, color: '#4C6663' }}>
                <b style={{ color: '#031B18', fontWeight: 600 }}>CRM &amp; Sales Automation.</b> Every lead scored,
                tagged and routed to the right rep in real time.
              </p>
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  minHeight: '176px',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    flex: '0 0 64px',
                    height: '120px',
                    borderRadius: '16px',
                    background: '#FFFFFF',
                    opacity: 0.5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transform: 'scale(.9)',
                  }}
                >
                  <span style={avStyle(pv, 34)}>{pv.ini}</span>
                  <span style={{ fontSize: '10px', color: '#4C6663' }}>{pv.name.split(' ')[0]}</span>
                </div>
                <div
                  style={{
                    flex: '0 1 190px',
                    minWidth: 0,
                    padding: '2px',
                    borderRadius: '20px',
                    background: 'conic-gradient(from 200deg, #0D5652, #1C7265, #289C91, #7FD6CB, #289C91, #0D5652)',
                    boxShadow: '0 18px 36px -20px rgba(3,27,24,.45)',
                  }}
                >
                  <div
                    style={{
                      borderRadius: '18px',
                      background: '#FFFFFF',
                      padding: '18px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      textAlign: 'center',
                    }}
                  >
                    <span style={avStyle(cur, 52)}>{cur.ini}</span>
                    <div
                      style={{
                        fontFamily: "'Clash Display', 'Geist', sans-serif",
                        fontWeight: 600,
                        fontSize: '16px',
                      }}
                    >
                      {cur.name}
                    </div>
                    <div style={{ fontSize: '11px', color: '#4C6663' }}>via {cur.src}</div>
                    <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#3E5452' }}>
                      <span>Score</span>
                      <span
                        aria-hidden="true"
                        style={{ flex: 1, height: '5px', borderRadius: '99px', background: '#E6EEED', overflow: 'hidden' }}
                      >
                        <span
                          style={{
                            display: 'block',
                            height: '100%',
                            borderRadius: '99px',
                            background: 'linear-gradient(90deg, #0D5652, #289C91)',
                            transition: 'width .4s ease',
                            width: `${cur.score}%`,
                          }}
                        />
                      </span>
                      <b style={{ color: '#031B18' }}>{cur.score}</b>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        ...PILL_COLORS[cur.status],
                      }}
                    >
                      ● {cur.status}
                    </span>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    flex: '0 0 64px',
                    height: '120px',
                    borderRadius: '16px',
                    background: '#FFFFFF',
                    opacity: 0.5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transform: 'scale(.9)',
                  }}
                >
                  <span style={avStyle(nx, 34)}>{nx.ini}</span>
                  <span style={{ fontSize: '10px', color: '#4C6663' }}>{nx.name.split(' ')[0]}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setLead((l) => (l + L - 1) % L)}
                  aria-label="Previous lead"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(3,27,24,.12)',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                    fontSize: '15px',
                    color: '#031B18',
                  }}
                >
                  ←
                </button>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '12px', color: '#4C6663' }}>
                  {lead + 1} / {L}
                </span>
                <button
                  type="button"
                  onClick={() => setLead((l) => (l + 1) % L)}
                  aria-label="Next lead"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(3,27,24,.12)',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                    fontSize: '15px',
                    color: '#031B18',
                  }}
                >
                  →
                </button>
              </div>
            </article>

            {/* 4 · MARKETING CHART */}
            <article
              style={{
                background: '#EAF1F0',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '32px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                minWidth: 0,
              }}
            >
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.5, color: '#4C6663' }}>
                <b style={{ color: '#031B18', fontWeight: 600 }}>Digital Marketing.</b> SEO, Google and Meta Ads tracked
                to revenue, not clicks.
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <div
                  role="group"
                  aria-label="Ad channel"
                  style={{
                    display: 'inline-flex',
                    padding: '3px',
                    borderRadius: '999px',
                    background: '#FFFFFF',
                    border: '1px solid rgba(3,27,24,.08)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setChannel('google')}
                    aria-pressed={channel === 'google'}
                    style={tabStyle(channel === 'google')}
                  >
                    Google Ads
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('meta')}
                    aria-pressed={channel === 'meta'}
                    style={tabStyle(channel === 'meta')}
                  >
                    Meta Ads
                  </button>
                </div>
                <span style={{ fontFamily: "'Clash Display', 'Geist', sans-serif", fontWeight: 600, fontSize: '15px' }}>
                  {channel === 'google' ? 'ROAS 3.6x' : 'ROAS 4.1x'}
                </span>
              </div>
              <div
                style={{
                  flex: 1,
                  minHeight: '140px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: '5px',
                  paddingTop: '30px',
                  borderBottom: '1px solid rgba(3,27,24,.12)',
                }}
              >
                {bars.map((b, i) => (
                  <div
                    key={i}
                    className="nx-cbar"
                    tabIndex={0}
                    style={{ height: b.height, background: b.background }}
                  >
                    <span className="nx-tip">{b.tip}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#4C6663' }}>
                <span>Jan</span>
                <span>Hover the bars · sample data</span>
                <span>Dec</span>
              </div>
            </article>

            {/* 5 · WEB & APPS */}
            <article
              style={{
                background: '#EAF1F0',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '32px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                minWidth: 0,
              }}
            >
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.5, color: '#4C6663' }}>
                <b style={{ color: '#031B18', fontWeight: 600 }}>Web, Apps &amp; UI/UX.</b> Fast WordPress, Shopify,
                Next.js and mobile builds that convert.
              </p>
              <div
                role="group"
                aria-label="Preview device"
                style={{
                  alignSelf: 'flex-start',
                  display: 'inline-flex',
                  padding: '3px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(3,27,24,.08)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setDevice('desktop')}
                  aria-pressed={isDesk}
                  style={tabStyle(isDesk)}
                >
                  Website
                </button>
                <button
                  type="button"
                  onClick={() => setDevice('mobile')}
                  aria-pressed={!isDesk}
                  style={tabStyle(!isDesk)}
                >
                  Mobile app
                </button>
              </div>
              <div
                style={{
                  flex: 1,
                  minHeight: '160px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                }}
              >
                {isDesk ? (
                  <div
                    className="nx-up"
                    style={{
                      width: '100%',
                      height: '150px',
                      borderRadius: '14px 14px 0 0',
                      background: '#FFFFFF',
                      border: '1px solid rgba(3,27,24,.1)',
                      borderBottom: 0,
                      overflow: 'hidden',
                      animationDuration: '.5s',
                    }}
                  >
                    <div
                      style={{
                        height: '24px',
                        background: '#F0F5F5',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '0 10px',
                      }}
                    >
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FF6B5F' }} />
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FFBE2E' }} />
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#2ACB42' }} />
                      <span
                        style={{
                          marginLeft: '8px',
                          fontSize: '10px',
                          color: '#4C6663',
                          fontFamily: "'Geist Mono', monospace",
                        }}
                      >
                        yourbrand.com
                      </span>
                    </div>
                    <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                      <div style={{ height: '10px', width: '62%', borderRadius: '4px', background: '#031B18' }} />
                      <div style={{ height: '7px', width: '80%', borderRadius: '4px', background: '#DBE5E4' }} />
                      <div style={{ height: '7px', width: '55%', borderRadius: '4px', background: '#DBE5E4' }} />
                      <div
                        style={{
                          marginTop: '6px',
                          height: '20px',
                          width: '88px',
                          borderRadius: '99px',
                          background: 'linear-gradient(90deg, #0D5652, #289C91)',
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className="nx-up"
                    style={{
                      width: '92px',
                      height: '158px',
                      borderRadius: '20px 20px 0 0',
                      border: '3px solid #031B18',
                      borderBottom: 0,
                      background: '#FFFFFF',
                      padding: '12px 9px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      animationDuration: '.5s',
                    }}
                  >
                    <div style={{ height: '4px', width: '26px', borderRadius: '4px', background: '#031B18', alignSelf: 'center' }} />
                    <div style={{ height: '46px', borderRadius: '9px', background: 'linear-gradient(135deg, #DEF5F7, #CBF3F2)' }} />
                    <div style={{ height: '6px', borderRadius: '4px', background: '#DBE5E4' }} />
                    <div style={{ height: '6px', width: '70%', borderRadius: '4px', background: '#DBE5E4' }} />
                    <div style={{ marginTop: 'auto', height: '18px', borderRadius: '99px', background: '#031B18' }} />
                  </div>
                )}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '8px 12px 8px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 10px 24px -14px rgba(3,27,24,.4)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      background: `conic-gradient(#22C55E 0 ${speedScore}%, #DDE7E6 ${speedScore}% 100%)`,
                    }}
                  >
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}
                    >
                      {speedScore}
                    </span>
                  </span>
                  <span style={{ fontSize: '11px', lineHeight: 1.35, color: '#3E5452' }}>
                    <b style={{ color: '#031B18' }}>{isDesk ? '0.8s' : '1.1s'}</b> load
                    <br />
                    {isDesk ? 'Core Web Vitals' : 'Lighthouse mobile'}
                  </span>
                </div>
              </div>
            </article>

            {/* 6 · CTA (gradient) */}
            <article
              style={{
                background:
                  'linear-gradient(135deg, #DBF5F7 0%, #C3F1EA 28%, #CAF2F0 52%, #C9F2F1 76%, #ADECEB 100%)',
                borderRadius: '32px',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                minWidth: 0,
              }}
            >
              <div aria-hidden="true" style={{ display: 'flex' }}>
                <span
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#031B18',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontWeight: 700,
                    border: '3px solid #FFFFFF',
                  }}
                >
                  Nx
                </span>
                <span
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    marginLeft: '-12px',
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#031B18"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
              </div>
              <h3
                style={{
                  margin: '10px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontSize: '24px',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: '#031B18',
                }}
              >
                Not sure what to automate first?
              </h3>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: '#1D3D3A' }}>
                Book a free 30-minute strategy call. We&apos;ll map your current workflows and show you the highest-ROI
                automation for your business.
              </p>
              <a
                href="#contact"
                style={{
                  marginTop: 'auto',
                  alignSelf: 'flex-start',
                  textDecoration: 'none',
                  background: '#031B18',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 500,
                  padding: '13px 20px',
                  borderRadius: '999px',
                  minHeight: '46px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                Book a strategy call <span aria-hidden="true">→</span>
              </a>
            </article>

            {/* 7 · TRUST TILES (wide) */}
            <article
              className="nx-wide"
              style={{
                background: '#EAF1F0',
                border: '1px solid rgba(3,27,24,.06)',
                borderRadius: '32px',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '22px',
                minWidth: 0,
              }}
            >
              <p style={{ margin: 0, fontSize: '17px', fontWeight: 500, color: '#031B18' }}>
                Built secure. Delivered under NDA.
              </p>
              <div className="nx-tiles">
                {[
                  {
                    l1: 'ISO 27001',
                    l2: 'Certified',
                    icon: (
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="11" width="16" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                    ),
                  },
                  {
                    l1: 'NDA on',
                    l2: 'Day One',
                    icon: (
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <path d="M14 2v6h6M9 15l2 2 4-4" />
                      </svg>
                    ),
                  },
                  {
                    l1: 'Full IP',
                    l2: 'Ownership',
                    icon: (
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="7.5" cy="15.5" r="4.5" />
                        <path d="m10.7 12.3 9.8-9.8M17 6l3 3M14 9l2 2" />
                      </svg>
                    ),
                  },
                  {
                    l1: '30-Day Launch',
                    l2: 'Support',
                    icon: (
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                        <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" />
                      </svg>
                    ),
                  },
                ].map((tile, idx) => (
                  <div
                    key={idx}
                    className="nx-tile"
                    style={{
                      borderRadius: '26px',
                      background: 'linear-gradient(180deg, #CCD5D4 0%, #455D5B 100%)',
                      padding: '22px 12px 20px',
                      minHeight: '180px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '22px',
                        background: 'radial-gradient(circle at 35% 25%, #F2F6F6, #9CAFAD 55%, #536F6C)',
                        boxShadow: 'inset 0 2px 5px rgba(255,255,255,.7), 0 10px 22px -10px rgba(0,0,0,.6)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      {tile.icon}
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: 600, lineHeight: 1.3, color: '#FFFFFF' }}>
                      {tile.l1}
                      <br />
                      {tile.l2}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <CapabilitiesBand />

          {/* Two paths: direct clients + agencies */}
          <div
            id="partners"
            style={{
              marginTop: '16px',
              borderRadius: '32px',
              background: '#031B18',
              color: '#FFFFFF',
              display: 'flex',
              flexWrap: 'wrap',
              overflow: 'hidden',
            }}
          >
            <div
              className="nx-path"
              style={{ flex: '1 1 420px', minWidth: 0, padding: '38px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '12px', letterSpacing: '.04em', color: '#B1BFBE' }}>
                  FOR BUSINESSES
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    padding: '5px 11px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,.2)',
                    color: '#E4ECEB',
                  }}
                >
                  B2B &amp; B2C
                </span>
              </div>
              <h3
                style={{
                  margin: '4px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontSize: '30px',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                }}
              >
                We build it for you.
              </h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#C6D0CF', maxWidth: '440px' }}>
                Direct projects for B2B and B2C brands, from local businesses to scaling startups. Fixed scope, fixed
                price, one team from kickoff to results.
              </p>
              <a
                href="#contact"
                style={{
                  marginTop: 'auto',
                  alignSelf: 'flex-start',
                  textDecoration: 'none',
                  background: '#FFFFFF',
                  color: '#031B18',
                  fontSize: '15px',
                  fontWeight: 500,
                  padding: '0 24px',
                  height: '50px',
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                Start a project <span aria-hidden="true">→</span>
              </a>
            </div>
            <div aria-hidden="true" style={{ flex: '0 0 1px', alignSelf: 'stretch', background: 'rgba(255,255,255,.12)' }} />
            <div
              className="nx-path"
              style={{
                flex: '1 1 420px',
                minWidth: 0,
                padding: '38px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                background: '#082B28',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '12px', letterSpacing: '.04em', color: '#B1BFBE' }}>
                  FOR AGENCIES
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    padding: '5px 11px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,.2)',
                    color: '#E4ECEB',
                  }}
                >
                  White-label
                </span>
              </div>
              <h3
                style={{
                  margin: '4px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontSize: '30px',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                }}
              >
                We build it under your brand.
              </h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#C6D0CF', maxWidth: '440px' }}>
                Web, AI and marketing delivery your agency can resell. NDA before the brief, your name on every file,
                and we never contact your client.
              </p>
              <a
                href="#contact"
                style={{
                  marginTop: 'auto',
                  alignSelf: 'flex-start',
                  textDecoration: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,.4)',
                  fontSize: '15px',
                  fontWeight: 500,
                  padding: '0 24px',
                  height: '50px',
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                Become a partner <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* 005 PROCESS */}
        <section id="process" className="nx-procwrap" style={{ marginTop: '128px', background: '#031513', position: 'relative' }}>
          <div className="nx-procstage" style={{ overflow: 'hidden' }}>
            <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '112px 24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <h2
                  style={{
                    margin: '22px 0 0',
                    maxWidth: '760px',
                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                    fontWeight: 600,
                    fontSize: 'clamp(40px, 5vw, 68px)',
                    lineHeight: 1.02,
                    letterSpacing: '-0.025em',
                    color: '#FFFFFF',
                  }}
                >
                  No surprises. A date on every step.
                </h2>
                <p
                  style={{
                    margin: '16px 0 0',
                    maxWidth: '560px',
                    fontSize: '17px',
                    lineHeight: 1.6,
                    color: '#B1BFBE',
                  }}
                >
                  You approve scope, timeline and price before anyone writes code.
                </p>
              </div>
              <div className="nx-steps" style={{ marginTop: '56px' }}>
                {[
                  {
                    num: '01',
                    tag: 'Week 1',
                    title: 'Discover',
                    desc: 'We audit your stack, funnel and competitors and hand you a written list of where revenue leaks.',
                    range: '',
                  },
                  {
                    num: '02',
                    tag: 'Blueprint',
                    title: 'Plan',
                    desc: 'Scope, timeline and fixed price, approved by you before anyone writes code.',
                    range: 'contain 17% contain 23%',
                  },
                  {
                    num: '03',
                    tag: 'Sprints',
                    title: 'Build',
                    desc: 'Weekly demos on a live staging link, so you never wait to see progress.',
                    range: 'contain 37% contain 43%',
                  },
                  {
                    num: '04',
                    tag: 'Go live',
                    title: 'Launch',
                    desc: 'Load and security testing before go-live, not after. 30 days of support included.',
                    range: 'contain 57% contain 63%',
                  },
                  {
                    num: '05',
                    tag: 'Ongoing',
                    title: 'Scale',
                    desc: 'We test on real traffic and grow what works. Same team, no handover.',
                    range: 'contain 77% contain 83%',
                  },
                ].map((stItem) => (
                  <div
                    key={stItem.num}
                    className={stItem.range ? 'nx-step nx-step-anim' : 'nx-step'}
                    style={
                      {
                        padding: '0 22px 0 22px',
                        borderLeft: '1px solid rgba(255,255,255,.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        ...(stItem.range ? { animationRange: stItem.range } : {}),
                      } as React.CSSProperties
                    }
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '8px',
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: '12px',
                        color: '#B1BFBE',
                      }}
                    >
                      <span>{stItem.num}</span>
                      <span>{stItem.tag}</span>
                    </div>
                    <h3
                      style={{
                        margin: '64px 0 0',
                        fontFamily: "'Clash Display', 'Geist', sans-serif",
                        fontSize: '22px',
                        fontWeight: 600,
                        letterSpacing: '-0.02em',
                        color: '#FFFFFF',
                      }}
                    >
                      {stItem.title}
                    </h3>
                    <p style={{ margin: '10px 0 0', fontSize: '14px', lineHeight: 1.6, color: '#B1BFBE' }}>
                      {stItem.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div
                className="nx-pline"
                aria-hidden="true"
                style={{ position: 'relative', marginTop: '44px', height: '1px', background: 'rgba(255,255,255,.12)' }}
              >
                <div
                  className="nx-pfill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transformOrigin: 'left center',
                    background: 'linear-gradient(90deg, rgba(255,255,255,.25), #FFFFFF)',
                    boxShadow: '0 0 12px rgba(255,255,255,.55)',
                  }}
                />
                {[
                  { left: 'calc(20% - 5px)', range: 'contain 17% contain 23%' },
                  { left: 'calc(40% - 5px)', range: 'contain 37% contain 43%' },
                  { left: 'calc(60% - 5px)', range: 'contain 57% contain 63%' },
                  { left: 'calc(80% - 5px)', range: 'contain 77% contain 83%' },
                ].map((dot, idx) => (
                  <span
                    key={idx}
                    className="nx-pdot"
                    style={
                      {
                        position: 'absolute',
                        top: '-5px',
                        left: dot.left,
                        width: '11px',
                        height: '11px',
                        borderRadius: '50%',
                        border: '2px solid #031513',
                        animationRange: dot.range,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
              <div style={{ marginTop: '56px', display: 'flex', justifyContent: 'center' }}>
                <a
                  href="#contact"
                  style={{
                    height: '50px',
                    padding: '0 8px 0 22px',
                    borderRadius: '999px',
                    background: '#FFFFFF',
                    color: '#031B18',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '15px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  Start with discovery
                  <span
                    aria-hidden="true"
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: '#031B18',
                      color: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
            <div
              className="nx-pglow"
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: '320px',
                background:
                  'radial-gradient(ellipse 55% 100% at 50% 100%, rgba(255,255,255,.22) 0%, rgba(155,175,173,.08) 45%, transparent 75%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </section>

        {/* 006 WORK */}
        <section id="work" style={{ maxWidth: '1200px', margin: '0 auto', padding: '128px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              What We&apos;ve Built
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#425A57',
              }}
            >
              Real systems for real clients across real estate, agencies and beauty, with the numbers to show for it.
            </p>
          </div>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Case studies"
            style={{ marginTop: '56px', display: 'flex', alignItems: 'center', gap: '20px' }}
          >
            <button
              type="button"
              className="nx-cs-side"
              onClick={() => csGo(cs - 1)}
              aria-label="Previous case study"
              style={{
                flexShrink: 0,
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: 0,
                background: '#031B18',
                color: '#FFFFFF',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
            <div
              onTouchStart={(e) => {
                touchXRef.current = e.touches && e.touches[0] ? e.touches[0].clientX : null;
              }}
              onTouchEnd={(e) => {
                if (touchXRef.current == null || !e.changedTouches || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - touchXRef.current;
                if (Math.abs(dx) > 40) csGo(cs + (dx < 0 ? 1 : -1));
                touchXRef.current = null;
              }}
              style={{ flex: 1, minWidth: 0, overflow: 'hidden', borderRadius: '60px' }}
            >
              <div
                style={{
                  display: 'flex',
                  transition: 'transform .7s cubic-bezier(.2,.7,.2,1)',
                  transform: `translateX(-${cs * 100}%)`,
                }}
              >
                {CS_DATA.map((c, i) => {
                  const on = i === cs;
                  return (
                    <div
                      key={c.name}
                      aria-hidden={!on}
                      aria-label={`${i + 1} of ${CS_COUNT}`}
                      style={{ flex: '0 0 100%', minWidth: 0, boxSizing: 'border-box' }}
                    >
                      <div style={{ background: '#EAF1F0', borderRadius: '60px', padding: '10px', display: 'flex', flexWrap: 'wrap' }}>
                        <div
                          style={{
                            flex: '1 1 340px',
                            minWidth: 0,
                            minHeight: '420px',
                            borderRadius: '52px',
                            background: 'radial-gradient(circle at 30% 18%, #445C5A 0%, #0C302D 55%, #031513 100%)',
                            boxShadow: 'inset 0 0 50px rgba(0,0,0,.55)',
                            position: 'relative',
                            display: 'grid',
                            placeItems: 'center',
                            overflow: 'hidden',
                          }}
                        >
                          <img
                            className="nx-csimg"
                            src={c.img}
                            alt=""
                            onError={hideBrokenImg}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                        </div>
                        <div
                          style={{
                            flex: '1 1 380px',
                            minWidth: 0,
                            padding: '40px 36px 36px',
                            display: 'flex',
                            flexDirection: 'column',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span
                              aria-hidden="true"
                              style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: '#031B18',
                                display: 'grid',
                                placeItems: 'center',
                              }}
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
                                <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4z" />
                              </svg>
                            </span>
                            <span
                              style={{
                                fontFamily: "'Clash Display', 'Geist', sans-serif",
                                fontSize: '19px',
                                fontWeight: 600,
                                letterSpacing: '-0.02em',
                              }}
                            >
                              {c.name}
                            </span>
                            <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#4C6663' }}>{c.industry}</span>
                          </div>
                          <h3
                            style={{
                              margin: '34px 0 0',
                              fontFamily: "'Clash Display', 'Geist', sans-serif",
                              fontSize: 'clamp(26px, 2.6vw, 34px)',
                              fontWeight: 500,
                              lineHeight: 1.15,
                              letterSpacing: '-0.025em',
                            }}
                          >
                            {c.title}
                          </h3>
                          <p style={{ margin: '14px 0 0', maxWidth: '440px', fontSize: '15px', lineHeight: 1.55, color: '#344846' }}>
                            {c.desc}
                          </p>
                          <a
                            href="#work"
                            tabIndex={on ? 0 : -1}
                            style={{
                              marginTop: '22px',
                              alignSelf: 'flex-start',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '10px',
                              minHeight: '44px',
                              fontSize: '15px',
                              fontWeight: 600,
                              textDecoration: 'none',
                              color: '#031B18',
                            }}
                          >
                            Read More{' '}
                            <span
                              aria-hidden="true"
                              style={{
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                background: '#92A8A6',
                                color: '#FFFFFF',
                                display: 'grid',
                                placeItems: 'center',
                                fontSize: '13px',
                              }}
                            >
                              →
                            </span>
                          </a>
                          <div
                            style={{
                              marginTop: 'auto',
                              paddingTop: '40px',
                              display: 'grid',
                              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                              gap: '16px',
                            }}
                          >
                            {c.metrics.map(([v, l], mIdx) => (
                              <div key={mIdx}>
                                <div
                                  className="nx-mv"
                                  style={{
                                    fontFamily: "'Clash Display', 'Geist', sans-serif",
                                    fontSize: 'clamp(26px, 2.6vw, 34px)',
                                    fontWeight: 500,
                                    letterSpacing: '-0.03em',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {v}
                                </div>
                                <div style={{ marginTop: '4px', fontSize: '14px', color: '#344846' }}>{l}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              type="button"
              className="nx-cs-side"
              onClick={() => csGo(cs + 1)}
              aria-label="Next case study"
              style={{
                flexShrink: 0,
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: 0,
                background: '#031B18',
                color: '#FFFFFF',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>

          <div style={{ marginTop: '26px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '14px' }}>
            <button
              type="button"
              className="nx-cs-bottom"
              onClick={() => csGo(cs - 1)}
              aria-label="Previous case study"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 0,
                background: '#031B18',
                color: '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              ←
            </button>
            <div role="group" aria-label="Choose case study" style={{ display: 'flex', gap: '4px' }}>
              {CS_DATA.map((c, i) => {
                const on = i === cs;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => csGo(i)}
                    aria-label={`Show ${c.name}`}
                    aria-current={on}
                    style={{
                      width: '28px',
                      height: '28px',
                      border: 0,
                      background: 'transparent',
                      cursor: 'pointer',
                      display: 'grid',
                      placeItems: 'center',
                      padding: 0,
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        height: '8px',
                        borderRadius: '99px',
                        transition: 'all .35s ease',
                        width: on ? '24px' : '8px',
                        background: on ? '#031B18' : '#BCC8C7',
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="nx-cs-bottom"
              onClick={() => csGo(cs + 1)}
              aria-label="Next case study"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 0,
                background: '#031B18',
                color: '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              →
            </button>
          </div>

          <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
            <span
              style={{
                padding: '2px',
                borderRadius: '999px',
                background: 'conic-gradient(from 90deg, #C2F0F1, #CFF1F4, #BDF0E8, #CAF3F1, #BAEFEE, #C2F0F1)',
              }}
            >
              <a
                href="#work"
                style={{
                  height: '52px',
                  padding: '0 8px 0 24px',
                  borderRadius: '999px',
                  background: '#031B18',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '15px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Explore all Case Studies
                <span
                  aria-hidden="true"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#233F3C',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  →
                </span>
              </a>
            </span>
          </div>
        </section>

        {/* 007 TESTIMONIALS */}
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '128px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              What They&apos;re Saying
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#425A57',
              }}
            >
              Straight from the teams we build for.
            </p>
          </div>
          <div className="nx-tm" style={{ marginTop: '56px', maxWidth: '980px', marginLeft: 'auto', marginRight: 'auto' }}>
            <div className="nx-tm-col nx-tm-low" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button
                type="button"
                className="nx-vcard"
                aria-label="Play video testimonial: [Video title, e.g. How Spotlight GB Calls Every Lead in 60 Seconds]"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '4 / 4.4',
                  border: 0,
                  padding: 0,
                  borderRadius: '26px',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: '#1D3D3A',
                }}
              >
                <img
                  className="nx-vimg"
                  src="/images/testimonial-video-1.jpg"
                  alt=""
                  onError={hideBrokenImg}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.72) 100%)',
                  }}
                />
                <span
                  className="nx-vplay"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,.28)',
                    WebkitBackdropFilter: 'blur(8px)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,.45)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </span>
                <span style={{ position: 'absolute', left: '20px', right: '20px', bottom: '20px', color: '#FFFFFF' }}>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontSize: '14px',
                      fontWeight: 600,
                    }}
                  >
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF">
                      <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4z" />
                    </svg>
                    [Client logo]
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '8px',
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontSize: '20px',
                      fontWeight: 600,
                      lineHeight: 1.2,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    [Video title, e.g. How Spotlight GB Calls Every Lead in 60 Seconds]
                  </span>
                </span>
              </button>
              {[
                {
                  img: '/images/testimonial-avatar-1.jpg',
                  quote: '[Client quote: two or three sentences on what NxTechNova built and the result it delivered.]',
                },
                {
                  img: '/images/testimonial-avatar-2.jpg',
                  quote: '[Short client quote about speed, communication or results.]',
                },
              ].map((t, idx) => (
                <figure
                  key={idx}
                  className="nx-tcard"
                  style={{
                    margin: 0,
                    background: '#EAF1F0',
                    borderRadius: '26px',
                    padding: '24px',
                    position: 'relative',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '22px',
                      fontFamily: 'Georgia, serif',
                      fontSize: '52px',
                      lineHeight: 1,
                      color: '#BCC8C7',
                    }}
                  >
                    “
                  </span>
                  <img
                    src={t.img}
                    alt=""
                    onError={hideBrokenImg}
                    style={{
                      display: 'block',
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #FFFFFF',
                    }}
                  />
                  <figcaption style={{ marginTop: '14px' }}>
                    <span style={{ display: 'block', fontSize: '14px', fontWeight: 600 }}>[Client name]</span>
                    <span style={{ display: 'block', fontSize: '12px', color: '#4C6663', marginTop: '3px' }}>
                      [Role, Company]
                    </span>
                  </figcaption>
                  <blockquote style={{ margin: '18px 0 0', fontSize: '14px', lineHeight: 1.6, color: '#1D3D3A' }}>
                    {t.quote}
                  </blockquote>
                </figure>
              ))}
            </div>

            <div className="nx-tm-col" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                {
                  img: '/images/avatar-2.jpg',
                  quote: '[Short client quote about speed, communication or results.]',
                },
                {
                  img: '/images/avatar-3.jpg',
                  quote: '[Client quote: two or three sentences on what NxTechNova built and the result it delivered.]',
                },
                {
                  img: '/images/testimonial-avatar-3.jpg',
                  quote: '[Client quote: two or three sentences on what NxTechNova built and the result it delivered.]',
                },
              ].map((t, idx) => (
                <figure
                  key={idx}
                  className="nx-tcard"
                  style={{
                    margin: 0,
                    background: '#EAF1F0',
                    borderRadius: '26px',
                    padding: '24px',
                    position: 'relative',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '22px',
                      fontFamily: 'Georgia, serif',
                      fontSize: '52px',
                      lineHeight: 1,
                      color: '#BCC8C7',
                    }}
                  >
                    “
                  </span>
                  <img
                    src={t.img}
                    alt=""
                    onError={hideBrokenImg}
                    style={{
                      display: 'block',
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #FFFFFF',
                    }}
                  />
                  <figcaption style={{ marginTop: '14px' }}>
                    <span style={{ display: 'block', fontSize: '14px', fontWeight: 600 }}>[Client name]</span>
                    <span style={{ display: 'block', fontSize: '12px', color: '#4C6663', marginTop: '3px' }}>
                      [Role, Company]
                    </span>
                  </figcaption>
                  <blockquote style={{ margin: '18px 0 0', fontSize: '14px', lineHeight: 1.6, color: '#1D3D3A' }}>
                    {t.quote}
                  </blockquote>
                </figure>
              ))}
            </div>

            <div className="nx-tm-col nx-tm-low" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <figure
                className="nx-tcard"
                style={{
                  margin: 0,
                  background: '#EAF1F0',
                  borderRadius: '26px',
                  padding: '24px',
                  position: 'relative',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '22px',
                    fontFamily: 'Georgia, serif',
                    fontSize: '52px',
                    lineHeight: 1,
                    color: '#BCC8C7',
                  }}
                >
                  “
                </span>
                <img
                  src="/images/testimonial-avatar-4.jpg"
                  alt=""
                  onError={hideBrokenImg}
                  style={{
                    display: 'block',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #FFFFFF',
                  }}
                />
                <figcaption style={{ marginTop: '14px' }}>
                  <span style={{ display: 'block', fontSize: '14px', fontWeight: 600 }}>[Client name]</span>
                  <span style={{ display: 'block', fontSize: '12px', color: '#4C6663', marginTop: '3px' }}>
                    [Role, Company]
                  </span>
                </figcaption>
                <blockquote style={{ margin: '18px 0 0', fontSize: '14px', lineHeight: 1.6, color: '#1D3D3A' }}>
                  [Short client quote about speed, communication or results.]
                </blockquote>
              </figure>
              <button
                type="button"
                className="nx-vcard"
                aria-label="Play video testimonial: [Video title, e.g. How Robins Estates Booked 12 Viewings on Day One]"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '4 / 4.4',
                  border: 0,
                  padding: 0,
                  borderRadius: '26px',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: '#1D3D3A',
                }}
              >
                <img
                  className="nx-vimg"
                  src="/images/testimonial-video-2.jpg"
                  alt=""
                  onError={hideBrokenImg}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.72) 100%)',
                  }}
                />
                <span
                  className="nx-vplay"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,.28)',
                    WebkitBackdropFilter: 'blur(8px)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,.45)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </span>
                <span style={{ position: 'absolute', left: '20px', right: '20px', bottom: '20px', color: '#FFFFFF' }}>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontSize: '14px',
                      fontWeight: 600,
                    }}
                  >
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF">
                      <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4z" />
                    </svg>
                    [Client logo]
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '8px',
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontSize: '20px',
                      fontWeight: 600,
                      lineHeight: 1.2,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    [Video title, e.g. How Robins Estates Booked 12 Viewings on Day One]
                  </span>
                </span>
              </button>
              <figure
                className="nx-tcard"
                style={{
                  margin: 0,
                  background: '#EAF1F0',
                  borderRadius: '26px',
                  padding: '24px',
                  position: 'relative',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '22px',
                    fontFamily: 'Georgia, serif',
                    fontSize: '52px',
                    lineHeight: 1,
                    color: '#BCC8C7',
                  }}
                >
                  “
                </span>
                <img
                  src="/images/avatar-1.jpg"
                  alt=""
                  onError={hideBrokenImg}
                  style={{
                    display: 'block',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #FFFFFF',
                  }}
                />
                <figcaption style={{ marginTop: '14px' }}>
                  <span style={{ display: 'block', fontSize: '14px', fontWeight: 600 }}>[Client name]</span>
                  <span style={{ display: 'block', fontSize: '12px', color: '#4C6663', marginTop: '3px' }}>
                    [Role, Company]
                  </span>
                </figcaption>
                <blockquote style={{ margin: '18px 0 0', fontSize: '14px', lineHeight: 1.6, color: '#1D3D3A' }}>
                  [Client quote: two or three sentences on what NxTechNova built and the result it delivered.]
                </blockquote>
              </figure>
            </div>
          </div>
          <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
            <a
              href="https://clutch.co/profile/nxtechnova"
              className="nx-link"
              style={{
                minHeight: '44px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '15px',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              Read all reviews on Clutch <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* 008 PRICING */}
        <section id="pricing" style={{ marginTop: '128px', background: '#031513', color: '#FFFFFF' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '112px 24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <h2
                style={{
                  margin: '22px 0 0',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontWeight: 600,
                  fontSize: 'clamp(40px, 5vw, 68px)',
                  lineHeight: 1.02,
                  letterSpacing: '-0.025em',
                  color: '#FFFFFF',
                }}
              >
                Simple pricing,
                <br />
                no hidden fees
              </h2>
              <p
                style={{
                  margin: '16px 0 0',
                  maxWidth: '560px',
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: '#B1BFBE',
                }}
              >
                One-time project fees. 50% upfront, 50% after delivery.
              </p>
            </div>

            <div className="nx-pkg" style={{ marginTop: '56px' }}>
              <div
                style={{
                  background: '#072A26',
                  border: '1px solid rgba(255,255,255,.06)',
                  borderRadius: '22px',
                  padding: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: '400px',
                }}
              >
                <h3 style={{ margin: 0, fontFamily: "'Clash Display', 'Geist', sans-serif", fontSize: '24px', fontWeight: 500 }}>
                  Starter
                </h3>
                <p style={{ margin: '14px 0 0', fontSize: '15px', lineHeight: 1.55, color: '#B1BFBE' }}>
                  {pkg === 'ai'
                    ? 'For teams automating their first workflow, like lead capture straight into the CRM.'
                    : 'A focused landing page or small business website that converts.'}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 500 }}>One-time</div>
                  <div
                    style={{
                      marginTop: '6px',
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontSize: '48px',
                      fontWeight: 600,
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}
                  >
                    {pkg === 'ai' ? '$1,400' : '[PRICE]'}
                  </div>
                  <div style={{ marginTop: '12px', fontSize: '14px', color: '#B1BFBE' }}>Live in [TIMELINE]</div>
                  <a
                    href="#contact"
                    style={{
                      marginTop: '32px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      height: '46px',
                      padding: '0 20px',
                      borderRadius: '12px',
                      background: '#FFFFFF',
                      color: '#031B18',
                      fontSize: '14px',
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    Get Started
                  </a>
                </div>
              </div>

              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: '#04211E',
                  border: '1px solid rgba(255,255,255,.08)',
                  borderRadius: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '10%',
                    right: '10%',
                    top: '-160px',
                    height: '360px',
                    background:
                      'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.22) 0%, rgba(144,166,164,.08) 45%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    padding: '26px 26px 0',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        fontFamily: "'Clash Display', 'Geist', sans-serif",
                        fontWeight: 700,
                        fontSize: '22px',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      NxTechNova
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 500,
                        padding: '3px 10px',
                        borderRadius: '999px',
                        border: '1px solid rgba(255,255,255,.3)',
                        background: 'rgba(255,255,255,.08)',
                      }}
                    >
                      Plus
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Service"
                    style={{
                      display: 'inline-flex',
                      padding: '4px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,.1)',
                      border: '1px solid rgba(255,255,255,.12)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setPkg('ai')}
                      aria-pressed={pkg === 'ai'}
                      style={{
                        minHeight: '38px',
                        padding: '0 16px',
                        borderRadius: '999px',
                        border: 0,
                        fontSize: '13px',
                        fontWeight: 500,
                        fontFamily: 'Geist, sans-serif',
                        cursor: 'pointer',
                        transition: 'all .25s ease',
                        background: pkg === 'ai' ? '#FFFFFF' : 'transparent',
                        color: pkg === 'ai' ? '#031B18' : '#E4ECEB',
                      }}
                    >
                      AI Automation
                    </button>
                    <button
                      type="button"
                      onClick={() => setPkg('web')}
                      aria-pressed={pkg === 'web'}
                      style={{
                        minHeight: '38px',
                        padding: '0 16px',
                        borderRadius: '999px',
                        border: 0,
                        fontSize: '13px',
                        fontWeight: 500,
                        fontFamily: 'Geist, sans-serif',
                        cursor: 'pointer',
                        transition: 'all .25s ease',
                        background: pkg === 'web' ? '#FFFFFF' : 'transparent',
                        color: pkg === 'web' ? '#031B18' : '#E4ECEB',
                      }}
                    >
                      Web &amp; Apps
                    </button>
                  </div>
                </div>
                <p
                  style={{
                    position: 'relative',
                    margin: '18px 26px 0',
                    maxWidth: '560px',
                    fontSize: '15px',
                    lineHeight: 1.55,
                    color: '#C6D0CF',
                  }}
                >
                  Fixed scope and a fixed price, agreed before kickoff. No hourly billing and no surprise invoices.
                </p>
                <div className="nx-pkg-inner" style={{ position: 'relative', flex: 1, marginTop: '36px' }}>
                  <div style={{ padding: '0 26px 26px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: '15px', fontWeight: 600 }}>Growth</div>
                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span
                        style={{
                          fontFamily: "'Clash Display', 'Geist', sans-serif",
                          fontSize: '46px',
                          fontWeight: 600,
                          letterSpacing: '-0.04em',
                          lineHeight: 1,
                        }}
                      >
                        {pkg === 'ai' ? '$3,200' : '[PRICE]'}
                      </span>
                      <span style={{ fontSize: '13px', color: '#B1BFBE' }}>one-time</span>
                    </div>
                    <p style={{ margin: '14px 0 0', fontSize: '15px', lineHeight: 1.55, color: '#B1BFBE' }}>
                      {pkg === 'ai'
                        ? 'For teams scaling lead follow-up across chat, email and WhatsApp.'
                        : 'A full business website with CRM routing, SEO setup and analytics.'}
                    </p>
                    <a
                      href="#contact"
                      style={{
                        marginTop: 'auto',
                        alignSelf: 'flex-start',
                        display: 'inline-flex',
                        alignItems: 'center',
                        height: '46px',
                        padding: '0 20px',
                        borderRadius: '12px',
                        background: '#0D332F',
                        border: '1px solid rgba(255,255,255,.22)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12)',
                        color: '#FFFFFF',
                        fontSize: '14px',
                        fontWeight: 500,
                        textDecoration: 'none',
                      }}
                    >
                      Get Started
                    </a>
                  </div>
                  <div className="nx-pkg-div" style={{ padding: '0 26px 26px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: '15px', fontWeight: 600 }}>Pro</div>
                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span
                        style={{
                          fontFamily: "'Clash Display', 'Geist', sans-serif",
                          fontSize: '46px',
                          fontWeight: 600,
                          letterSpacing: '-0.04em',
                          lineHeight: 1,
                        }}
                      >
                        {pkg === 'ai' ? '$4,800' : '[PRICE]'}
                      </span>
                      <span style={{ fontSize: '13px', color: '#B1BFBE' }}>one-time</span>
                    </div>
                    <p style={{ margin: '14px 0 0', fontSize: '15px', lineHeight: 1.55, color: '#B1BFBE' }}>
                      {pkg === 'ai'
                        ? 'For multi-step systems with AI calling, scoring and reporting.'
                        : 'A custom web app, e-commerce store or mobile app MVP.'}
                    </p>
                    <a
                      href="#contact"
                      style={{
                        marginTop: 'auto',
                        alignSelf: 'flex-start',
                        display: 'inline-flex',
                        alignItems: 'center',
                        height: '46px',
                        padding: '0 20px',
                        borderRadius: '12px',
                        background: '#0D332F',
                        border: '1px solid rgba(255,255,255,.22)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12)',
                        color: '#FFFFFF',
                        fontSize: '14px',
                        fontWeight: 500,
                        textDecoration: 'none',
                      }}
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: '14px',
                background: 'linear-gradient(90deg, #072A26 0%, #0D332F 100%)',
                border: '1px solid rgba(255,255,255,.06)',
                borderRadius: '18px',
                padding: '22px 26px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '14px' }}>
                <h3 style={{ margin: 0, fontFamily: "'Clash Display', 'Geist', sans-serif", fontSize: '24px', fontWeight: 500 }}>
                  Scale
                </h3>
                <span style={{ fontSize: '15px', color: '#E4ECEB' }}>
                  {pkg === 'ai' ? 'From $10,500' : 'From [PRICE]'}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px' }}>
                <span style={{ fontSize: '15px', color: '#B1BFBE' }}>
                  Tailored for teams that need multi-system builds and a dedicated team.
                </span>
                <a
                  href="#contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: '46px',
                    padding: '0 20px',
                    borderRadius: '12px',
                    background: '#0D332F',
                    border: '1px solid rgba(255,255,255,.22)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12)',
                    color: '#FFFFFF',
                    fontSize: '14px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  Talk to Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* INTEGRATIONS */}
        <section style={{ padding: '128px 0 0', overflow: 'hidden' }}>
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              Technology Ecosystem
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#425A57',
              }}
            >
              We connect your CRM, inbox, ads, calendar and payments into one automation layer. No migration, no rip and
              replace.
            </p>
          </div>
          <div className="nx-int" style={{ position: 'relative', marginTop: '56px' }}>
            <div
              aria-label="Tools we integrate with"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)',
                maskImage: 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)',
              }}
            >
              {[
                { cls: 'nx-int-l', list: INT_ROW_1 },
                { cls: 'nx-int-r', list: INT_ROW_2 },
                { cls: 'nx-int-l2', list: INT_ROW_3 },
              ].map((row, rIdx) => (
                <div key={rIdx} style={{ overflow: 'hidden' }}>
                  <div className={row.cls} style={{ display: 'flex', width: 'max-content', gap: '10px', padding: '5px 0' }}>
                    {row.list.map((t, idx) => (
                      <span
                        key={idx}
                        className="nx-chip2"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '12px',
                          height: '46px',
                          padding: '0 6px 0 18px',
                          borderRadius: '999px',
                          background: '#EAF1F0',
                          border: '1px solid rgba(3,27,24,.05)',
                          fontSize: '14px',
                          fontWeight: 500,
                          color: '#1D3D3A',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t.name}
                        <span
                          aria-hidden="true"
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '50%',
                            background: '#0C302D',
                            color: '#FFFFFF',
                            display: 'grid',
                            placeItems: 'center',
                            fontFamily: "'Clash Display', 'Geist', sans-serif",
                            fontSize: '12px',
                            fontWeight: 700,
                          }}
                        >
                          {t.ini}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '300px',
                height: '300px',
                margin: '-150px 0 0 -150px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(222,245,247,.85) 0%, rgba(210,245,239,.45) 32%, rgba(240,245,245,.9) 55%, rgba(240,245,245,0) 72%)',
                pointerEvents: 'none',
              }}
            />
            <a
              href="#contact"
              className="nx-int-orb"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '136px',
                height: '136px',
                margin: '-68px 0 0 -68px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 28%, #334745 0%, #04221F 55%, #010A09 100%)',
                boxShadow: '0 0 0 6px rgba(255,255,255,.6), 0 24px 50px -16px rgba(3,27,24,.6)',
                color: '#FFFFFF',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontWeight: 700,
                  fontSize: '22px',
                  letterSpacing: '-0.02em',
                }}
              >
                Nx
              </span>
              <span style={{ fontSize: '12px', fontWeight: 500 }}>Connect your stack</span>
            </a>
          </div>
        </section>

        {/* 010 FAQ */}
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '128px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h2
              style={{
                margin: '22px 0 0',
                fontFamily: "'Clash Display', 'Geist', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(40px, 5vw, 68px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              Everything You Need to Know
            </h2>
            <p
              style={{
                margin: '16px 0 0',
                maxWidth: '560px',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#425A57',
              }}
            >
              Quick answers about our services, how we work, and how pricing and payments are handled.
            </p>
          </div>
          <div style={{ maxWidth: '820px', margin: '56px auto 0' }}>
            <div role="tablist" aria-label="FAQ topics" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
              {FAQ_TAB_DEFS.map(([key, label, icon]) => {
                const on = key === faqTab;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setFaqTab(key);
                      setOpenFaq(0);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      minHeight: '40px',
                      padding: '0 16px',
                      borderRadius: '999px',
                      border: 0,
                      fontSize: '14px',
                      fontWeight: 500,
                      fontFamily: 'Geist, sans-serif',
                      cursor: 'pointer',
                      transition: 'all .25s ease',
                      background: on ? '#031B18' : 'transparent',
                      color: on ? '#FFFFFF' : '#4C6663',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={icon} />
                    </svg>
                    {label}
                  </button>
                );
              })}
            </div>
            <div role="tabpanel" style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {faqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={f.q}
                    className="nx-faq"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(3,27,24,.06)',
                      borderRadius: '16px',
                      padding: '0 22px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 0,
                        padding: '20px 0',
                        minHeight: '44px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '20px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontFamily: 'Geist, sans-serif',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#031B18',
                      }}
                    >
                      <span>{f.q}</span>
                      <span
                        aria-hidden="true"
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          display: 'grid',
                          placeItems: 'center',
                          fontSize: '22px',
                          fontWeight: 300,
                          lineHeight: 1,
                          flexShrink: 0,
                          transition: 'transform .3s ease, background .3s ease, color .3s ease',
                          transform: `rotate(${isOpen ? '45deg' : '0deg'})`,
                          background: isOpen ? '#031B18' : '#EBF2F1',
                          color: isOpen ? '#FFFFFF' : '#031B18',
                        }}
                      >
                        +
                      </span>
                    </button>
                    <div
                      style={{
                        display: 'grid',
                        transition: 'grid-template-rows .35s ease',
                        gridTemplateRows: isOpen ? '1fr' : '0fr',
                      }}
                    >
                      <div style={{ overflow: 'hidden' }}>
                        <p style={{ margin: 0, padding: '0 40px 20px 0', fontSize: '15px', lineHeight: 1.65, color: '#425A57' }}>
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p style={{ margin: '28px 0 0', textAlign: 'center', fontSize: '15px', color: '#425A57' }}>
              Still have a question? <a href="#contact">Send us a message</a> and a real person replies within 24 hours.
            </p>
          </div>
        </section>

        {/* CTA + FOOTER */}
        <footer
          id="contact"
          className="nx-silkbase"
          style={{
            position: 'relative',
            marginTop: '128px',
            overflow: 'hidden',
            backgroundImage: 'linear-gradient(180deg, #DDE7E6 0%, #AFBDBC 25%, #62807D 50%, #1C3C39 72%, #010C0B 100%)',
          }}
        >
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, filter: 'blur(40px)' }}>
            <div
              className="nx-fold"
              style={{
                position: 'absolute',
                left: '-30%',
                top: '10%',
                width: '160%',
                height: '110%',
                borderRadius: '50%',
                borderTop: '90px solid rgba(255,255,255,.55)',
                borderLeft: '40px solid rgba(255,255,255,.18)',
              }}
            />
            <div
              className="nx-fold-r"
              style={{
                position: 'absolute',
                left: '-10%',
                top: '30%',
                width: '130%',
                height: '90%',
                borderRadius: '50%',
                borderTop: '70px solid rgba(5,39,35,.75)',
                borderRight: '50px solid rgba(255,255,255,.22)',
              }}
            />
            <div
              className="nx-fold"
              style={{
                position: 'absolute',
                left: '10%',
                top: '-20%',
                width: '110%',
                height: '80%',
                borderRadius: '50%',
                borderBottom: '80px solid rgba(255,255,255,.4)',
                animationDuration: '40s',
              }}
            />
            {[
              { left: '8%', top: '-10%', w: '70%', h: '60%', bg: 'rgba(255,255,255,.95)', delay: '0s' },
              { left: '45%', top: '5%', w: '80%', h: '55%', bg: 'rgba(164,182,180,.9)', delay: '-6s' },
              { left: '-20%', top: '30%', w: '75%', h: '55%', bg: 'rgba(233,240,239,.85)', delay: '-12s' },
              { left: '30%', top: '45%', w: '90%', h: '60%', bg: 'rgba(13,51,47,.95)', delay: '-3s' },
              { left: '-10%', top: '62%', w: '120%', h: '60%', bg: 'rgba(2,16,15,1)', delay: '-9s' },
            ].map((s, idx) => (
              <div
                key={idx}
                className="nx-silk"
                style={{
                  position: 'absolute',
                  left: s.left,
                  top: s.top,
                  width: s.w,
                  height: s.h,
                  borderRadius: '50%',
                  background: `radial-gradient(ellipse at 50% 50%, ${s.bg} 0%, transparent 68%)`,
                  animationDelay: s.delay,
                }}
              />
            ))}
          </div>
          <div
            style={{
              position: 'relative',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '112px 24px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '460px',
                borderRadius: '44px',
                padding: '30px 26px 26px',
                background: 'rgba(62,84,82,.42)',
                WebkitBackdropFilter: 'blur(26px)',
                backdropFilter: 'blur(26px)',
                border: '1px solid rgba(255,255,255,.35)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35), 0 50px 90px -40px rgba(0,0,0,.6)',
                color: '#FFFFFF',
              }}
            >
              {!sent ? (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,.18)',
                        border: '1px solid rgba(255,255,255,.35)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
                        <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4z" />
                      </svg>
                    </span>
                    <h2
                      style={{
                        margin: '16px 0 0',
                        fontFamily: "'Clash Display', 'Geist', sans-serif",
                        fontSize: '28px',
                        fontWeight: 600,
                        lineHeight: 1.15,
                        letterSpacing: '-0.025em',
                      }}
                    >
                      Your Competitors Are Automating.
                      <br />
                      Are You?
                    </h2>
                    <p style={{ margin: '10px 0 0', fontSize: '14px', lineHeight: 1.5, color: '#E4ECEB' }}>
                      Stop losing leads to slow follow-up. Tell us what&apos;s costing you money and we&apos;ll reply within 24
                      hours.
                    </p>
                  </div>
                  <form onSubmit={submitForm} style={{ marginTop: '22px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="nx-name" className="nx-sr">
                      Your name
                    </label>
                    <input
                      id="nx-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name*"
                      className="nx-ginput"
                      style={{
                        height: '42px',
                        padding: '0 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,.18)',
                        background: 'rgba(3,27,24,.35)',
                        fontSize: '14px',
                        fontFamily: 'Geist, sans-serif',
                        color: '#FFFFFF',
                        width: '100%',
                        boxSizing: 'border-box',
                      }}
                    />
                    <label htmlFor="nx-company" className="nx-sr">
                      Company name
                    </label>
                    <input
                      id="nx-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your company name"
                      className="nx-ginput"
                      style={{
                        height: '42px',
                        padding: '0 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,.18)',
                        background: 'rgba(3,27,24,.35)',
                        fontSize: '14px',
                        fontFamily: 'Geist, sans-serif',
                        color: '#FFFFFF',
                        width: '100%',
                        boxSizing: 'border-box',
                      }}
                    />
                    <label htmlFor="nx-email" className="nx-sr">
                      Business email
                    </label>
                    <input
                      id="nx-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Your business email*"
                      className="nx-ginput"
                      style={{
                        height: '42px',
                        padding: '0 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,.18)',
                        background: 'rgba(3,27,24,.35)',
                        fontSize: '14px',
                        fontFamily: 'Geist, sans-serif',
                        color: '#FFFFFF',
                        width: '100%',
                        boxSizing: 'border-box',
                      }}
                    />
                    <label htmlFor="nx-phone" className="nx-sr">
                      Phone or WhatsApp
                    </label>
                    <input
                      id="nx-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Phone / WhatsApp"
                      className="nx-ginput"
                      style={{
                        height: '42px',
                        padding: '0 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,.18)',
                        background: 'rgba(3,27,24,.35)',
                        fontSize: '14px',
                        fontFamily: 'Geist, sans-serif',
                        color: '#FFFFFF',
                        width: '100%',
                        boxSizing: 'border-box',
                      }}
                    />
                    <label htmlFor="nx-svc" className="nx-sr">
                      Service needed
                    </label>
                    <div style={{ position: 'relative' }}>
                      <select
                        id="nx-svc"
                        name="service"
                        required
                        defaultValue=""
                        className="nx-ginput nx-select"
                        style={{
                          height: '42px',
                          padding: '0 40px 0 14px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,.18)',
                          background: 'rgba(3,27,24,.35)',
                          fontSize: '14px',
                          fontFamily: 'Geist, sans-serif',
                          color: '#FFFFFF',
                          width: '100%',
                          boxSizing: 'border-box',
                          WebkitAppearance: 'none',
                          appearance: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        <option value="" disabled>
                          Service you need*
                        </option>
                        <option>AI Automation</option>
                        <option>App Development</option>
                        <option>Web Development</option>
                        <option>Creative &amp; Branding</option>
                        <option>Digital Marketing</option>
                        <option>Partner With Us</option>
                        <option>E-commerce Marketing</option>
                        <option>Not sure yet</option>
                      </select>
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ position: 'absolute', right: '14px', top: '14px', pointerEvents: 'none' }}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                    <label htmlFor="nx-details" className="nx-sr">
                      Project details
                    </label>
                    <textarea
                      id="nx-details"
                      name="details"
                      rows={4}
                      placeholder="Share project details"
                      className="nx-ginput"
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,.18)',
                        background: 'rgba(3,27,24,.35)',
                        fontSize: '14px',
                        fontFamily: 'Geist, sans-serif',
                        color: '#FFFFFF',
                        resize: 'vertical',
                        minHeight: '96px',
                      }}
                    />
                    <label
                      style={{
                        display: 'flex',
                        gap: '9px',
                        alignItems: 'flex-start',
                        marginTop: '4px',
                        fontSize: '11px',
                        lineHeight: 1.5,
                        color: '#E4ECEB',
                        textAlign: 'left',
                      }}
                    >
                      <input type="checkbox" required style={{ marginTop: '1px', width: '16px', height: '16px', flexShrink: 0 }} />
                      I agree to receive calls, SMS and emails from NxTechNova about my inquiry. Reply STOP to opt out.
                    </label>
                    <button
                      type="submit"
                      className="nx-send"
                      style={{
                        margin: '10px auto 0',
                        height: '46px',
                        padding: '0 26px',
                        border: 0,
                        borderRadius: '999px',
                        background: '#031B18',
                        color: '#FFFFFF',
                        fontSize: '14px',
                        fontWeight: 600,
                        fontFamily: 'Geist, sans-serif',
                        cursor: 'pointer',
                      }}
                    >
                      Send Your Request
                    </button>
                  </form>
                </>
              ) : (
                <div
                  className="nx-up"
                  role="status"
                  style={{
                    minHeight: '440px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '14px',
                    animationDuration: '.5s',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#031B18"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Clash Display', 'Geist', sans-serif",
                      fontSize: '28px',
                      fontWeight: 600,
                      letterSpacing: '-0.025em',
                    }}
                  >
                    Thanks, {sentName}. We&apos;ve got it.
                  </h2>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: '#E4ECEB', maxWidth: '320px' }}>
                    A real person will review your request and reply within 24 hours with clear next steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setSentName('');
                    }}
                    style={{
                      marginTop: '6px',
                      minHeight: '44px',
                      padding: '0 18px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,.4)',
                      background: 'transparent',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      fontFamily: 'Geist, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    Send another request
                  </button>
                </div>
              )}
            </div>

            <div
              style={{
                marginTop: '26px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '4px 18px',
                fontSize: '13px',
                color: '#FFFFFF',
              }}
            >
              <a href="https://wa.me/14027361621" className="nx-flink" style={{ color: '#FFFFFF', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}>
                WhatsApp us
              </a>
              <span aria-hidden="true" style={{ opacity: 0.5, alignSelf: 'center' }}>
                ·
              </span>
              <a href="mailto:inquiries@nxtechnova.com" className="nx-flink" style={{ color: '#FFFFFF', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}>
                inquiries@nxtechnova.com
              </a>
              <span aria-hidden="true" style={{ opacity: 0.5, alignSelf: 'center' }}>
                ·
              </span>
              <a href="tel:+14027361621" className="nx-flink" style={{ color: '#FFFFFF', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}>
                +1 (402) 736-1621
              </a>
            </div>

            <div
              style={{
                width: '100%',
                marginTop: '64px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '8px 24px',
                paddingBottom: '14px',
                borderBottom: '1px solid rgba(255,255,255,.14)',
              }}
            >
              {[
                {
                  href: 'https://www.linkedin.com/company/nxtexhnova',
                  name: 'LinkedIn',
                  path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.57-2.3 3.2V21H9z',
                },
                {
                  href: 'https://www.instagram.com/nxtechnova',
                  name: 'Instagram',
                  path: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.8a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z',
                },
                {
                  href: 'https://www.facebook.com/nxtechnova',
                  name: 'Facebook',
                  path: 'M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.7v8z',
                },
                {
                  href: 'https://x.com/Nxtechnova',
                  name: 'X (Twitter)',
                  path: 'M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.4 4.7H5.6z',
                },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  className="nx-flink"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    minHeight: '44px',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,.16)',
                      border: '1px solid rgba(255,255,255,.25)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFFFFF">
                      <path d={soc.path} />
                    </svg>
                  </span>
                  {soc.name}
                  <span aria-hidden="true" style={{ opacity: 0.7 }}>
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <nav
              aria-label="Footer"
              style={{
                width: '100%',
                marginTop: '8px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '4px 20px',
              }}
            >
              {[
                ['#our-services', 'Services'],
                ['#work', 'Case Studies'],
                ['#pricing', 'Packages'],
                ['#top', 'FAQ'],
                ['#partners', 'Partners'],
                ['#top', 'Terms'],
                ['#top', 'Privacy'],
              ].map(([href, label]) => (
                <a
                  key={label}
                  href={href}
                  className="nx-flink"
                  style={{
                    minHeight: '44px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: '#E4ECEB',
                    textDecoration: 'none',
                    fontSize: '14px',
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
            <div
              style={{
                width: '100%',
                marginTop: '40px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <p style={{ margin: '0 0 18px', fontSize: '12px', color: '#C6D0CF' }}>
                © 2026 NxTechNova. All rights reserved.
              </p>
              <div
                className="nx-wm"
                aria-hidden="true"
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '12px',
                  color: '#FFFFFF',
                  fontFamily: "'Clash Display', 'Geist', sans-serif",
                  fontWeight: 600,
                  fontSize: 'clamp(64px, 9vw, 128px)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                }}
              >
                <svg width="0.7em" height="0.7em" viewBox="0 0 24 24" fill="#FFFFFF" style={{ marginTop: '.12em' }}>
                  <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4z" />
                </svg>
                <span>NxTechNova</span>
              </div>
              <p style={{ margin: '0 0 18px', fontSize: '12px', color: '#C6D0CF' }}>Karachi · London · USA</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
