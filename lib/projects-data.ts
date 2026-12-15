import type { LucideIcon } from "lucide-react";
import {
    BellRing,
    Bot,
    Database,
    Lock,
    MessageSquare,
    ScanBarcode,
    Shield,
    Terminal,
    Truck,
} from "lucide-react";

export type ProjectSlug = "delivery-crm" | "sqlscope";

export type Shot = {
    src: string;
    alt: string;
    caption: string;
    position?: "top" | "center";
};

export type Walkthrough = {
    src: string;
    poster: string;
};

export type Project = {
    slug: ProjectSlug;
    index: string;
    name: string;
    tagline: string;
    summary: string;
    role: string;
    deployment: string;
    host: string;
    liveUrl: string;
    githubUrl: string;
    /** Soft backdrop behind the screenshot on the home page. */
    tint: string;
    cover: Shot;
    /** Looping, muted product walkthrough recorded from the live app. */
    video: Walkthrough;
    highlights: string[];
    stack: string[];
    caseStudy: {
        overview: string;
        pipelineTitle: string;
        pipeline: { icon: LucideIcon; label: string; sub: string }[];
        gallery: Shot[];
        challengesTitle: string;
        /** Text wrapped in `backticks` renders as inline code. */
        challenges: { title: string; body: string }[];
        features: { title: string; body: string }[];
        architecture: string[];
    };
};

export const projects: Project[] = [
    {
        slug: "delivery-crm",
        index: "01",
        name: "Delivery CRM",
        tagline: "Multi-tenant logistics & fleet management platform",
        summary:
            "A full-stack CRM for last-mile delivery: hub inbound barcode scanning, agent dispatch, and cash-on-delivery (COD) settlement tracking across isolated organizations and teams.",
        role: "Full Stack Developer",
        deployment: "Vercel + Render + Supabase",
        host: "delivery-crm-eight.vercel.app",
        liveUrl: "https://delivery-crm-eight.vercel.app",
        githubUrl: "https://github.com/krishnan15599/Delivery-CRM",
        tint: "from-[#f3e7cf] via-[#efe4d0] to-[#dfe8e4]",
        cover: {
            src: "/assets/delivery-crm/dashboard.png",
            alt: "Delivery CRM operations dashboard with COD metrics, today's delivery flow and agents on duty",
            caption: "Operations dashboard · COD metrics & live delivery flow",
        },
        video: {
            src: "/videos/delivery-crm.mp4",
            poster: "/videos/delivery-crm-poster.webp",
        },
        highlights: [
            "Layered Node.js/Express API on PostgreSQL (Supabase) with JWT auth and 4-tier RBAC",
            "API-key order ingestion (`/api/integrations/orders`) tested with a FreshKart storefront",
            "Live customer tracking, role-scoped Socket.IO chat and Web Push notifications",
        ],
        stack: [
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
        caseStudy: {
            overview:
                "Delivery CRM was engineered to unify fragmented last-mile logistics workflows into a single multi-tenant platform. Businesses can onboard isolated organizations, ingest orders automatically from external e-commerce storefronts via API keys, scan parcels at regional hubs, dispatch field riders, and reconcile Cash-on-Delivery (COD) collections in real time.",
            pipelineTitle: "End-to-end multi-tenant logistics pipeline",
            pipeline: [
                { icon: Database, label: "FreshKart API", sub: "/api/integrations/orders" },
                { icon: ScanBarcode, label: "Hub Inbound", sub: "Barcode scan & dispatch" },
                { icon: Truck, label: "Live Tracking", sub: "/track/:token" },
                { icon: MessageSquare, label: "Socket.IO Chat", sub: "Role-based visibility" },
                { icon: BellRing, label: "Web Push", sub: "COD & alerts" },
            ],
            gallery: [
                {
                    src: "/assets/delivery-crm/ai-assistant.png",
                    alt: "Delivery CRM AI assistant summarising today's deliveries next to the dashboard",
                    caption: "AI assistant summarising today's operations",
                },
                {
                    src: "/assets/delivery-crm/deliveries.png",
                    alt: "Deliveries table with tracking numbers, agents, COD amounts and lifecycle statuses",
                    caption: "Deliveries, dispatch queue & lifecycle statuses",
                },
                {
                    src: "/assets/delivery-crm/live-dispatch.png",
                    alt: "Delivery detail with a live courier route map, telemetry and audit timeline",
                    caption: "Live courier route, GPS telemetry & audit trail",
                },
                {
                    src: "/assets/delivery-crm/rider-view.png",
                    alt: "Rider mobile view with today's route, COD to collect and OTP delivery actions",
                    caption: "Rider view · OTP / e-POD delivery & cash to collect",
                },
                {
                    src: "/assets/delivery-crm/collections.png",
                    alt: "Collections page reconciling pending, collected and settled COD cash",
                    caption: "COD collections & cash settlement",
                },
                {
                    src: "/assets/delivery-crm/agents.png",
                    alt: "Delivery agents with vehicles, hubs, cash due, ratings and duty status",
                    caption: "Field fleet · vehicles, hubs & cash due",
                },
                {
                    src: "/assets/delivery-crm/chat.png",
                    alt: "Role-scoped chat between staff, riders and customers with translation and listen",
                    caption: "Role-scoped chat with translate & listen",
                },
                {
                    src: "/assets/delivery-crm-tracking.png",
                    alt: "Public tracking page with shipment timeline and courier support chat",
                    caption: "Public live-tracking page & Socket.IO chat",
                },
                {
                    src: "/assets/delivery-crm/reports.png",
                    alt: "Analytics and operational reports with delivery trend chart and CSV export",
                    caption: "Analytics & operational reports · CSV export",
                },
                {
                    src: "/assets/delivery-crm/customers.png",
                    alt: "Customer directory with contact details, order counts and lifetime spend",
                    caption: "Customer directory & lifetime value",
                },
                {
                    src: "/assets/delivery-crm-demoshop.png",
                    alt: "FreshKart demo storefront that pushes orders into Delivery CRM",
                    caption: "FreshKart demo storefront (order ingestion)",
                },
                {
                    src: "/assets/delivery-crm-login.png",
                    alt: "Delivery CRM branded login and PWA install flow",
                    caption: "Branded auth & PWA install flow",
                    position: "center",
                },
            ],
            challengesTitle: "Technical challenges",
            challenges: [
                {
                    title: "Multi-tenant isolation & 4-tier RBAC",
                    body: "Every organization operates in an isolated tenant boundary backed by PostgreSQL (Supabase) and Express middleware. JWT authentication resolves the user's organization, team, and role (`SuperAdmin`, `Admin`, `Manager`, `Agent`) to enforce strict route and record-level access control.",
                },
                {
                    title: "Real-time tracking & role-scoped Socket.IO chat",
                    body: "Customers track shipments via tokenized public links (`/track/:token`) without needing an account. Each delivery has a linked Socket.IO chat channel where message visibility and send permissions adapt dynamically between customers, assigned riders, and support staff.",
                },
                {
                    title: "Merchant API ingestion & COD reconciliation",
                    body: "Merchants generate scoped API keys to push orders directly into `/api/integrations/orders` (verified end-to-end with the built-in FreshKart demo storefront). Orders move through hub barcode scanning, rider proof-of-delivery, and pending-to-settled cash reconciliation.",
                },
            ],
            features: [
                {
                    title: "Hub inbound & barcode dispatch",
                    body: "Scan incoming parcels at hub checkpoints, bulk-assign riders, and print shipping labels.",
                },
                {
                    title: "COD cash settlement tracking",
                    body: "Real-time visibility into pending cash-on-delivery balances per rider and settled collections.",
                },
                {
                    title: "Web Push & PWA support",
                    body: "VAPID-powered browser push notifications for dispatch and COD updates, installable as a Progressive Web App.",
                },
                {
                    title: "Dedicated rider mobile view",
                    body: "Streamlined field view for agents to update delivery statuses and capture proof of delivery.",
                },
            ],
            architecture: [
                "React 19 + TypeScript",
                "Vite",
                "Tailwind CSS",
                "TanStack Query",
                "Node.js + Express.js",
                "PostgreSQL (Supabase)",
                "Socket.IO Realtime",
                "Web Push (VAPID)",
                "JWT + API Key Auth",
                "Vercel + Render",
            ],
        },
    },
    {
        slug: "sqlscope",
        index: "02",
        name: "SQLScope",
        tagline: "Browser-based SQL client & AI query studio",
        summary:
            "A zero-install SQL client for PostgreSQL and MySQL with multi-tab Monaco editing, a live schema explorer, sortable paginated results, and a schema-aware Gemini AI assistant behind a hardened Express 5 proxy.",
        role: "Full Stack Developer",
        deployment: "Vercel + Render + Supabase",
        host: "sqlscope.vercel.app",
        liveUrl: "https://sqlscope.vercel.app",
        githubUrl: "https://github.com/krishnan15599/SQLScope",
        tint: "from-[#dfe3ff] via-[#e6e4f7] to-[#ece9f2]",
        cover: {
            src: "/assets/sqlscope/workspace.png",
            alt: "SQLScope workspace with the schema explorer, a revenue query in Monaco and its results grid",
            caption: "SQL workspace · schema explorer, Monaco editor & results grid",
        },
        video: {
            src: "/videos/sqlscope.mp4",
            poster: "/videos/sqlscope-poster.webp",
        },
        highlights: [
            "Database-enforced `BEGIN READ ONLY` transactions, 15s timeouts and 1,000-row caps",
            "SSRF & DNS-rebinding protection with IP pinning; credentials kept in ephemeral UUID sessions",
            "Schema-aware Gemini assistant (NL-to-SQL, explain, debug) with multi-model fallback",
        ],
        stack: [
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
        caseStudy: {
            overview:
                "SQLScope removes the friction of downloading a desktop database client when you just want to inspect a schema, test a query, or explore a dataset. Open the browser, connect to PostgreSQL or MySQL (or click “Try Demo” to explore a live Supabase shop database), write queries in VS Code's Monaco Editor, and inspect sortable paginated results, all backed by a hardened Express 5 proxy.",
            pipelineTitle: "Browser-to-database execution pipeline",
            pipeline: [
                { icon: Terminal, label: "Monaco Studio", sub: "Tabs & schema tree" },
                { icon: Shield, label: "Express 5 API", sub: "SSRF + DNS pinning" },
                { icon: Lock, label: "UUID Sessions", sub: "In-memory creds" },
                { icon: Database, label: "PG / MySQL", sub: "BEGIN READ ONLY" },
                { icon: Bot, label: "Gemini AI", sub: "Multi-model fallback" },
            ],
            gallery: [
                {
                    src: "/assets/sqlscope/ai-generate.png",
                    alt: "SQLScope AI assistant turning a plain-English question into SQL that runs in a new tab",
                    caption: "Plain English → schema-aware SQL, run in a new tab",
                },
                {
                    src: "/assets/sqlscope/ai-fix.png",
                    alt: "SQLScope AI assistant explaining a failing query and suggesting the fix",
                    caption: "AI explains & fixes a failing query",
                },
                {
                    src: "/assets/sqlscope/jsonb.png",
                    alt: "Results grid showing typed columns including text arrays and JSONB attributes",
                    caption: "Typed results grid · JSONB & array columns",
                },
                {
                    src: "/assets/sqlscope/light-theme.png",
                    alt: "SQLScope light theme with multiple query tabs and an aggregate query",
                    caption: "Light theme & multi-tab workspace",
                },
                {
                    src: "/assets/sqlscope-connect.png",
                    alt: "SQLScope database connection dialog with one-click demo",
                    caption: "PostgreSQL / MySQL connect & one-click demo",
                    position: "center",
                },
            ],
            challengesTitle: "Security & engineering highlights",
            challenges: [
                {
                    title: "Database-enforced read-only safety",
                    body: "Instead of relying on fragile SQL string-matching to block accidental writes, SQLScope wraps queries in real database transactions (`BEGIN READ ONLY`), enforces 15s query timeouts, and caps result sets at 1,000 rows.",
                },
                {
                    title: "SSRF, DNS-rebinding & ephemeral UUID sessions",
                    body: "An Express 5 proxy keeps database credentials in server memory via ephemeral UUID sessions with per-IP limits and idle timeout. Enforced SSRF and DNS-rebinding protection (IP pinning, private/loopback IPv4 and IPv6 blocklists), Helmet, CORS, and rate limiting.",
                },
                {
                    title: "Schema-aware Gemini AI assistant & CI monorepo",
                    body: "Built a schema-aware Gemini AI assistant (natural-language-to-SQL, explain, debug) with multi-model fallback; structured as a Zod-typed npm monorepo tested with Vitest and Supertest, CI on GitHub Actions, deployed on Vercel, Render, and Supabase.",
                },
            ],
            features: [
                {
                    title: "Multi-tab Monaco SQL editor",
                    body: "Full VS Code SQL syntax highlighting, multiple independent query tabs, `Ctrl+Enter` execution, and a persistent dark/light theme.",
                },
                {
                    title: "Interactive schema explorer",
                    body: "Browse databases, schemas, tables, views, and column metadata (data types, primary keys, nullability) in real time.",
                },
                {
                    title: "Sortable, paginated results grid",
                    body: "Built with TanStack Table for client-side pagination, column sorting, NULL styling, and full-value tooltips on long text.",
                },
                {
                    title: "Shared type-safe monorepo",
                    body: "Zod-typed npm monorepo tested with Vitest & Supertest and automated with GitHub Actions CI.",
                },
            ],
            architecture: [
                "React 19 + TypeScript",
                "Vite + Tailwind CSS",
                "Monaco Editor",
                "TanStack Query & Table",
                "Zustand",
                "Node.js + Express 5",
                "PostgreSQL & MySQL",
                "Gemini API",
                "Zod Validation",
                "Vitest + Supertest",
                "GitHub Actions CI",
                "Vercel + Render + Supabase",
            ],
        },
    },
];

export function getProject(slug: ProjectSlug): Project {
    const project = projects.find((p) => p.slug === slug);
    if (!project) throw new Error(`Unknown project: ${slug}`);
    return project;
}
