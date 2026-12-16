import portraitCutout from '../assets/portrait-cutout.webp';
import moneyLenderPortfolio from '../assets/captures/money-lender-portfolio.webp';
import moneyLenderDashboard from '../assets/captures/money-lender-dashboard.webp';
import moneyLenderHero from '../assets/captures/money-lender-hero.webp';
import meetmindCapture from '../assets/captures/meetmind-capture.webp';
import meetmindDashboard from '../assets/captures/meetmind-dashboard.webp';
import quickchatWorkspace from '../assets/captures/quickchat-workspace.webp';

export const HERO_CONTENT = {
  name: 'Rajdeep Singh',
  firstName: 'RAJDEEP',
  lastName: 'SINGH',
  availability: 'Open to remote internships',
  email: 'dk708362@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rajdeep-singh-3900b12b9/',
  moneyLenderUrl: 'https://money-lender-app.vercel.app',
  quickChatUrl: 'https://mern-chatbox.vercel.app',
  locationNote: "Developer · BCA '28 · West Bengal, IN",
  portrait: {
    src: portraitCutout,
    width: 974,
    height: 1440,
    alt: 'Portrait of Rajdeep Singh in warm golden-hour lighting wearing a slate-blue t-shirt and wireless earbuds.',
  },
  planes: {
    backLeftPortal: {
      id: 'ml-hero-portal',
      projectId: 'money-lender',
      src: moneyLenderHero,
      alt: '',
    },
    backRightDashboard: {
      id: 'mm-readiness',
      projectId: 'meetmind-ai',
      src: meetmindDashboard,
      alt: '',
    },
    backBottomDark: {
      id: 'ml-dark-card',
      projectId: 'money-lender',
      src: moneyLenderDashboard,
      alt: '',
    },
    leftPrimary: {
      id: 'ml-portfolio',
      projectId: 'money-lender',
      src: moneyLenderPortfolio,
      label: 'Money Lender — Portfolio Overview',
    },
    rightPrimary: {
      id: 'mm-capture',
      projectId: 'meetmind-ai',
      src: meetmindCapture,
      label: 'MeetMind AI — Dual WASAPI & Live Transcript',
    },
    rightForeground: {
      id: 'qc-workspace',
      projectId: 'quick-chat',
      src: quickchatWorkspace,
      label: 'Quick Chat — Real-Time Socket.IO Workspace',
    },
  },
  projects: [
    {
      id: 'money-lender',
      code: '01',
      label: 'MONEY LENDER',
      subtitle: 'Loan Management Platform · Portfolio & Dual-Portal RBAC',
      href: 'https://money-lender-app.vercel.app',
    },
    {
      id: 'meetmind-ai',
      code: '02',
      label: 'MEETMIND AI',
      subtitle: 'Offline Desktop Assistant · Rust, Tauri 2 & Local CUDA',
      href: null,
    },
    {
      id: 'quick-chat',
      code: '03',
      label: 'QUICK CHAT',
      subtitle: 'MERN + Socket.IO Messaging · Real-Time Presence & Media',
      href: 'https://mern-chatbox.vercel.app',
    },
  ],
};
