# LPU Research Assistant - Developer Technical Documentation 🛠️💻

Welcome to the technical developer manual for the **LPU Research Assistant** platform. This document provides a deep, comprehensive architectural overview of the codebase, design system, data model, state management, authentication flows, PWA configuration, and extension guidelines for software engineers and maintainers.

---

## 🏗️ Architecture Overview

The application is engineered as a modern **Next.js 15 App Router** application built with React, TypeScript, Tailwind CSS, Lucide Icons, and Supabase backend services.

```
                  +-----------------------------------+
                  |         Client Browser            |
                  |    (React 19 / Next.js PWA)       |
                  +-----------------+-----------------+
                                    |
          +-------------------------+-------------------------+
          |                         |                         |
          v                         v                         v
+-------------------+     +-------------------+     +-------------------+
|  Notice Feed &    |     |  Academic Tools & |     |  Supabase Cloud   |
|   Admin Module    |     |   AI Engines      |     | Auth & Database   |
| (admin@lpu.in)    |     | (Search, Citations|     |  (PostgreSQL +    |
+---------+---------+     | Gaps, PDF, Notes) |     |      RLS)         |
          |               +---------+---------+     +---------+---------+
          |                         |                         |
          +-------------------------+-------------------------+
```

---

## 📂 Project Directory Structure

```
D:\research_assitant\
├── database.sql               # Supabase PostgreSQL schema, RLS policies & seed data
├── .env.example               # Environment variable keys template
├── .env.local                 # Local environment configuration
├── manifest.json (public/)    # PWA Web App manifest definition
├── sw.js (public/)            # PWA Service Worker for offline asset caching
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root HTML layout, font setup & PWA SW loader
│   │   ├── page.tsx           # Main application view & tab state manager
│   │   └── globals.css        # Tailwind CSS imports & custom animations
│   ├── components/
│   │   ├── Navbar.tsx         # LPU Dark Logo header, navigation tabs, admin state
│   │   ├── AdminLoginModal.tsx# Supabase Admin login modal for admin@lpu.in
│   │   ├── NoticesSection.tsx # Homepage notice feed with admin CRUD operations
│   │   ├── LiteratureSearch.tsx# Indexed paper search, filters & citation triggers
│   │   ├── PaperSummaries.tsx # AI paper abstract summarizer & insight extractor
│   │   ├── CitationGenerator.tsx# Multi-format citation generator (APA, MLA, IEEE, BibTeX)
│   │   ├── ResearchGap.tsx    # Literature gap identifier & LPU grant proposal angle
│   │   ├── NotesWorkspace.tsx # Tagged markdown notebook with Supabase persistence
│   │   ├── PdfUploader.tsx    # PDF document parser & metadata extraction engine
│   │   ├── AiChatbot.tsx      # LPU Research AI co-pilot with prompt presets
│   │   ├── ReferenceManager.tsx# Personal reference library & BibTeX exporter
│   │   └── Footer.tsx         # University footer & system connectivity status
│   ├── lib/
│   │   ├── supabase.ts        # Supabase JS client with graceful offline fallback
│   │   └── mockData.ts        # Pre-loaded LPU seed notices & academic papers
│   └── types/
│       └── index.ts           # TypeScript interfaces (Notice, Paper, Note, etc.)
├── README.md                  # User guide, GitHub push & Vercel deployment manual
├── Developer.md               # Technical developer documentation (This file)
├── Instructions.md            # Original project requirements document
├── package.json               # Package dependencies and npm scripts
└── tsconfig.json              # TypeScript compiler configuration
```

---

## 🔐 Authentication & Security Model

- **Admin Account**: `admin@lpu.in`
- **Auth Provider**: Supabase Authentication (`@supabase/supabase-js`).
- **Control Flow**:
  1. The `AdminLoginModal` executes `supabase.auth.signInWithPassword({ email, password })`.
  2. Upon successful authentication, `isAdminLoggedIn` state is set to `true` and the admin's email is bound to the application context.
  3. When `isAdminLoggedIn` is true, the `NoticesSection` unlocks administrative controls:
     - **Publish Notice** button.
     - **Edit Notice** action modal.
     - **Pin Notice** to top of notice board.
     - **Delete Notice** action.
  4. **Graceful Fallback**: If Supabase credentials are not populated in `.env.local`, the client operates in **Local Session Mode**, allowing offline demonstration and testing of `admin@lpu.in` privileges without app crashes.

---

## 🗄️ Database Schema & Row Level Security (RLS)

The database schema defined in `database.sql` enforces strict PostgreSQL security policies:

### 1. `notices` Table
```sql
CREATE TABLE notices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'General',
    is_pinned BOOLEAN DEFAULT false,
    author_email TEXT NOT NULL DEFAULT 'admin@lpu.in',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```
- **RLS Policy**: `SELECT` is public (`true`). `INSERT`, `UPDATE`, and `DELETE` require `auth.jwt() ->> 'email' = 'admin@lpu.in'`.

### 2. `papers` Table
```sql
CREATE TABLE papers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    authors TEXT NOT NULL,
    abstract TEXT NOT NULL,
    journal TEXT NOT NULL,
    year INTEGER NOT NULL,
    doi TEXT,
    field_of_study TEXT NOT NULL DEFAULT 'Computer Science',
    citations_count INTEGER DEFAULT 0,
    url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 3. `notes` Table
```sql
CREATE TABLE notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    project TEXT DEFAULT 'General',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 4. `references` Table
```sql
CREATE TABLE references (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    title TEXT NOT NULL,
    authors TEXT NOT NULL,
    journal TEXT,
    year INTEGER NOT NULL,
    volume TEXT,
    issue TEXT,
    pages TEXT,
    doi TEXT,
    url TEXT,
    citation_style TEXT DEFAULT 'APA',
    folder TEXT DEFAULT 'General',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

---

## 📱 Progressive Web App (PWA) Implementation

1. **Manifest File** (`public/manifest.json`):
   - Configured with `display: "standalone"`, dark theme color `#0f172a`, and LPU primary brand color `#ea580c`.
   - Embeds dark LPU SVG logo: `https://www.lpu.in/images/logo/LPU-logo-dark.svg`.

2. **Service Worker** (`public/sw.js`):
   - Listens for `install`, `activate`, and `fetch` events.
   - Caches core static assets for offline performance.

3. **Install Trigger**:
   - `Navbar.tsx` listens for the browser's `beforeinstallprompt` event and renders a high-visibility **"Install App"** button with animation.

---

## 🧩 Key Component Modules & Interactions

| Component | Responsibility & Interactions |
| :--- | :--- |
| `Navbar.tsx` | Header bar with embedded dark LPU logo, mobile drawer toggle, tab switcher, PWA installer prompt, and Admin login trigger. |
| `NoticesSection.tsx` | Primary Homepage feed. Renders university notices with category filtering, search, and full Admin CRUD. |
| `LiteratureSearch.tsx` | Academic paper search engine with field filters, citation metrics, and instant links to summarizer & reference manager. |
| `PaperSummaries.tsx` | AI-powered abstract parser generating Executive Summary, Core Objectives, Methodology, Key Findings, and Limitations. |
| `CitationGenerator.tsx` | Formats citations in APA, MLA, IEEE, Chicago, Harvard, and BibTeX styles with single-click copy and file export. |
| `ResearchGap.tsx` | Identifies literature gaps, methodological bottlenecks, and proposes novel research questions & LPU Seed Grant proposal angles. |
| `NotesWorkspace.tsx` | Rich markdown note-taking environment supporting project tags, search, and `.md` file downloads. |
| `PdfUploader.tsx` | Drag-and-drop PDF parser extracting metadata, reading time estimates, section breakdown, and key concepts. |
| `AiChatbot.tsx` | Conversational research assistant equipped with presets for statistical tests, LaTeX code, and LPU DRD policies. |
| `ReferenceManager.tsx` | Manages personal reference libraries, categorizes into project folders, and exports to BibTeX (`.bib`). |

---

## 🚀 How to Extend the Codebase

1. **Adding a New Academic Tool**:
   - Create your component in `src/components/YourTool.tsx`.
   - Add your tab definition to `navItems` array in `src/components/Navbar.tsx`.
   - Render your component conditionally in `src/app/page.tsx` when `activeTab === 'yourtool'`.

2. **Connecting Real LLM APIs**:
   - Replace the simulation timer in `src/components/AiChatbot.tsx` or `src/components/PaperSummaries.tsx` with a Next.js API route (`src/app/api/chat/route.ts`) invoking OpenAI, Gemini, or Anthropic SDKs.

---

## 📝 Code Quality & Guidelines

- **Zero-Crash Defensive Coding**: All optional fields, API failures, and missing environment variables degrade gracefully.
- **Strict TypeScript Types**: Defined in `src/types/index.ts`.
- **Aesthetic Excellence**: Vibrant dark mode UI palette with curated amber/orange LPU branding accents, glassmorphism cards, and micro-animations.
