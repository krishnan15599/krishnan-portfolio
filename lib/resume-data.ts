export const resumeProfile = {
    name: "KRISHNAN K",
    displayName: "Krishnan K",
    headline: "Software Engineer | Angular, React, TypeScript, Node.js",
    location: "Bengaluru, Karnataka",
    email: "Krishnan15599@gmail.com",
    phone: "9994094528",
    phoneFormatted: "+91 99940 94528",
    linkedin: "https://www.linkedin.com/in/krishnan-k-a2bb4a17b/",
    github: "https://github.com/krishnan15599",
    summary:
        "Software Engineer with 3+ years of experience building enterprise SaaS, CRM, and omnichannel communication platforms. Strong expertise in Angular (including Angular 19), TypeScript, RxJS, and React, with hands-on experience integrating REST APIs and WebSocket/WebRTC-based real-time features. Delivered production Campaign Management, Wallet/Billing, Real-Time Chat, Calling, Collections, and Partner/White-label portal systems for WhatsApp, RCS, SMS, Email, and Voice channels, from requirement analysis through deployment. Hands-on backend experience building a multi-tenant full-stack Delivery CRM with Node.js, Express.js, PostgreSQL (Supabase), and Socket.IO. Built AI-powered projects integrating the Gemini API and ElevenLabs, including a schema-aware AI SQL assistant and conversational AI features.",
};

export const coreCompetencies = [
    "SaaS Product Development",
    "Omnichannel CRM Systems",
    "Real-Time Chat & Dashboards",
    "WebRTC/SIP Calling",
    "Wallet & Billing Workflows",
    "Campaign Automation",
    "WhatsApp Business & RCS",
    "Reusable Component Architecture",
    "Collections & Recovery Workflows",
    "Partner / White-label Platforms",
];

export interface ExperienceItem {
    role: string;
    company: string;
    location: string;
    date: string;
    subtitle: string;
    hasEcosystem?: boolean;
    points: {
        category?: string;
        text: string;
    }[];
}

export const experiences: ExperienceItem[] = [
    {
        role: "Software Engineer",
        company: "MsgKart",
        location: "Bengaluru, Karnataka",
        date: "Dec 2024 – Present",
        subtitle:
            "AI-powered SaaS CRM platform for omnichannel business communication across WhatsApp, RCS, SMS, and Voice.",
        hasEcosystem: true,
        points: [
            {
                category: "CRM & Real-Time",
                text: "Built Campaign Manager workflows in Angular 19 and TypeScript across WhatsApp, RCS, and SMS: template and flow campaigns, scheduled sends, audience targeting (CSV, tags, queries), rechurn logic, credit checks, and RCS-to-SMS fallback.",
            },
            {
                category: "CRM & Real-Time",
                text: "Engineered a real-time WhatsApp/RCS/Instagram inbox on a WebSocket layer with heartbeat, auto-reconnect, message status tracking (sent, delivered, read, failed), an offline outbox, IndexedDB chat caching, and agent tools (notes, assignment, lead linking).",
            },
            {
                category: "CRM & Real-Time",
                text: "Enabled browser-based WhatsApp Business Calling using WebRTC, SIP.js, and Plivo SDK: call pop-ups, click-to-call, auto-dialer, and a calling dashboard with recordings and transcripts.",
            },
            {
                category: "CRM & Real-Time",
                text: "Produced visual automation tools: a drag-and-drop WhatsApp chatbot flow builder, RCS flow and form builders, WhatsApp Flows (Meta), and an IVR flow builder; added a DLT-compliant SMS module.",
            },
            {
                category: "Portals & Billing",
                text: "Owned the Recharge Wallet and Billing modules end-to-end — GST calculation, real-time pricing, usage, statements, rate card, invoices, and Razorpay payment integration — plus registration, plans & pricing, and Razorpay subscriptions, from requirement analysis through deployment.",
            },
            {
                category: "Portals & Billing",
                text: "Built React + TypeScript collections portal: bucket rules (AND/OR), scheduled multi-channel sends per bucket (WhatsApp, RCS with SMS fallback, SMS, Email, Voice Bot), overdue case management, agent desk with promise-to-pay tracking, payment links and browser calling, and bulk CSV case upload.",
            },
            {
                category: "Portals & Billing",
                text: "Developed Super Admin and Partner (reseller / white-label) portals in React: customer onboarding wizard, approval workflows for registrations, subscriptions and wallet recharges, per-business pricing, partner credits, custom branding, domain settings, and brand-colour theming; shipped Partner and Super Admin as separate deployable builds.",
            },
            {
                category: "Portals & Billing",
                text: "Integrated Angular and React apps via an iframe/postMessage layer, embedding the chat and flow builders in the collections portal; connected Zoho, API-key and webhook integrations, with Cognito auth and token-refresh interceptors.",
            },
            {
                category: "Platform & Docs",
                text: "Delivered CRM modules: Leads, Contacts with query-builder segments, Ticketing, Appointments/Calendar, Ads Manager (click-to-WhatsApp), Call Monitor, and AI Voice/Chat Agent interfaces with call records, transcripts, and knowledge base.",
            },
            {
                category: "Platform & Docs",
                text: "Led the Angular 16 to 19 upgrade (Standalone Components, Signals, new control flow) and acted as release owner: merged ~350 feature PRs and ran development-to-production releases across the Angular and React repos.",
            },
            {
                category: "Platform & Docs",
                text: "Authored the public API documentation site (Docusaurus, MDX, Postman) covering WhatsApp, RCS, Voice, promotions, inbound webhooks, Profile Integration, and Collections APIs.",
            },
            {
                category: "Platform & Docs",
                text: "Architected reusable Angular Material components adopted across modules; collaborated with backend developers, designers, QA, and stakeholders in Agile sprints, including planning, reviews, and effort estimation.",
            },
        ],
    },
    {
        role: "Frontend Developer",
        company: "Propass",
        location: "Coimbatore, Tamil Nadu",
        date: "Nov 2023 – Nov 2024",
        subtitle: "Event ticketing and booking platform.",
        hasEcosystem: false,
        points: [
            {
                text: "Crafted responsive dashboards and customer-facing booking modules using React, Material UI, and Bootstrap.",
            },
            {
                text: "Authored reusable UI components and optimized performance across event listing, ticket booking, and payment workflows.",
            },
            {
                text: "Proposed UX improvements for high-traffic flows and integrated REST APIs across multiple modules with backend developers.",
            },
        ],
    },
    {
        role: "Associate Software Engineer",
        company: "Tech Mahindra",
        location: "India",
        date: "Aug 2021 – Sep 2022",
        subtitle: "Enterprise application development, cloud platforms, and support workflows.",
        hasEcosystem: false,
        points: [
            {
                text: "Completed structured training in enterprise application development, cloud platforms (Azure, AWS, Terraform), and support workflows; supported bug fixing, cross-browser testing, and JIRA defect tracking.",
            },
        ],
    },
];

export const msgkartApps = [
    {
        id: "crm",
        name: "CRM (Angular 19)",
        host: "crm.msgkart.com",
        summary:
            "Enterprise omnichannel CRM upgraded from Angular 16 to 19 (Standalone Components, Signals, new control flow): Campaign Manager (WhatsApp, RCS, SMS), WebSocket Chat Inbox with IndexedDB caching, WebRTC/SIP.js/Plivo Calling, DrawFlow/IVR Studio, Razorpay Wallet & Billing, Leads, Ticketing, Ads Manager, and AI Voice/Chat Agents.",
    },
    {
        id: "collections",
        name: "Collections Portal (React)",
        host: "MsgKart & Digitap",
        summary:
            "React + TypeScript collections & recovery portal featuring AND/OR bucket rules, scheduled multi-channel sends (WhatsApp, RCS with SMS fallback, SMS, Email, Voice Bot), overdue case management, agent desk with promise-to-pay tracking, payment links, browser calling, bulk CSV upload, and embedded Angular Studio iframes.",
    },
    {
        id: "superadmin",
        name: "Super Admin (React)",
        host: "admin.msgkart.com",
        summary:
            "Separate deployable platform governance build for business onboarding approvals, registrations, subscriptions & wallet recharge approvals, per-business pricing, partner credits, and platform-wide controls.",
    },
    {
        id: "partner",
        name: "Partner Portal (React)",
        host: "White-label Domains",
        summary:
            "Separate deployable reseller & white-label portal with customer onboarding wizard, custom branding, custom domain settings, live brand-colour theming, partner credits, and per-business pricing workflows.",
    },
];

export const skillCategories = [
    {
        id: "frontend",
        title: "Frontend",
        skills: [
            "Angular (19)",
            "TypeScript",
            "JavaScript (ES6+)",
            "React",
            "Next.js",
            "RxJS",
            "HTML5",
            "CSS3",
            "SCSS",
            "Tailwind CSS",
            "Bootstrap",
            "Material UI",
            "Angular Material",
            "TanStack Query",
            "Redux Toolkit",
            "Zustand",
            "Formik",
            "Yup",
            "Recharts",
        ],
    },
    {
        id: "backend",
        title: "Backend & Integration",
        skills: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "PostgreSQL",
            "MySQL",
            "Supabase",
            "JWT",
            "Zod",
            "Socket.IO",
            "Web Push",
            "WebSocket",
            "WebRTC",
            "SIP.js",
            "Plivo SDK",
            "AWS Cognito",
            "Firebase Cloud Messaging",
            "Gemini API",
            "ElevenLabs",
            "Docusaurus",
        ],
    },
    {
        id: "platforms",
        title: "Payments & Platforms",
        skills: [
            "Razorpay",
            "SaaS",
            "CRM",
            "Zoho",
            "WhatsApp Business",
            "RCS",
            "SMS",
            "Voice",
            "Vercel",
            "Render",
        ],
    },
    {
        id: "engineering",
        title: "Engineering",
        skills: [
            "Reusable Component Architecture",
            "Micro-frontend / iframe (postMessage)",
            "White-label Theming",
            "Role-Based UI Access",
            "Performance Optimization",
            "Root-Cause Analysis",
            "Requirement Analysis",
            "UI Accessibility (WCAG)",
        ],
    },
    {
        id: "tools",
        title: "Tools & Process",
        skills: [
            "Git",
            "GitHub Actions",
            "Vitest",
            "Playwright",
            "Sentry",
            "AWS Amplify",
            "Postman",
            "JIRA",
            "Figma",
            "Agile / Scrum Methodology",
            "NgRx (Currently Learning)",
        ],
    },
];

export const education = {
    degree: "Bachelor of Engineering — Computer Science & Engineering",
    institution: "Sri Ramakrishna Engineering College, Coimbatore",
    badge: "B.E. CSE",
};

export const projectsSummary = [
    {
        slug: "/delivery-crm",
        title: "Delivery CRM — Multi-Tenant Logistics & Fleet Management Platform",
        role: "Full Stack Developer",
        deployment: "Vercel + Render",
        liveUrl: "https://delivery-crm-eight.vercel.app",
        githubUrl: "https://github.com/krishnan15599/Delivery-CRM",
        techStack: [
            "React 19",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "TanStack Query",
            "Node.js",
            "Express.js",
            "PostgreSQL (Supabase)",
            "Socket.IO",
            "Web Push",
        ],
        bullets: [
            "Built a multi-tenant, full-stack CRM for last-mile delivery operations, hub inbound barcode scanning, agent dispatching, and cash-on-delivery (COD) settlement tracking across isolated organizations and teams, deployed on Vercel and Render.",
            "Engineered a layered Node.js/Express REST API and PostgreSQL schema (Supabase) with JWT authentication, role-based access control (SuperAdmin, Admin, Manager, Agent), and API-key-secured merchant order ingestion (/api/integrations/orders) tested with a demo e-commerce storefront (FreshKart).",
            "Implemented real-time customer tracking (/track/:token), delivery-linked Socket.IO chat (customer to agent/admin/manager support with role-based visibility rules), and Web Push / in-app notifications.",
        ],
    },
    {
        slug: "/sqlscope",
        title: "SQLScope — Browser-Based SQL Client & AI Query Studio",
        role: "Full Stack Developer",
        deployment: "Vercel + Render + Supabase",
        liveUrl: "https://sqlscope.vercel.app",
        githubUrl: "https://github.com/krishnan15599/SQLScope",
        techStack: [
            "React 19",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Monaco Editor",
            "TanStack Query/Table",
            "Zustand",
            "Node.js",
            "Express 5",
            "PostgreSQL",
            "MySQL",
            "Zod",
            "Gemini API",
        ],
        bullets: [
            "Engineered a zero-install SQL client for PostgreSQL and MySQL with multi-tab Monaco editing, live schema explorer, and sortable paginated results; an Express 5 proxy keeps credentials in server memory via ephemeral UUID sessions with per-IP limits and idle timeout.",
            "Enforced database-level safety with BEGIN READ ONLY transactions, 15s query timeouts, and 1,000-row caps, plus SSRF and DNS-rebinding protection (IP pinning, private/loopback IPv4 and IPv6 blocklists), Helmet, CORS, and rate limiting.",
            "Built a schema-aware Gemini AI assistant (natural-language-to-SQL, explain, debug) with multi-model fallback; structured as a Zod-typed npm monorepo tested with Vitest and Supertest, CI on GitHub Actions, deployed on Vercel, Render, and Supabase.",
        ],
    },
];
