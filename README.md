# LPU Research Assistant Platform 🎓⚡

**LPU Research Assistant** is a complete, modern academic research platform built specifically for **Lovely Professional University (LPU, Punjab, India)**. Powered by Next.js 15, Supabase Cloud DB, Tailwind CSS, and Progressive Web App (PWA) capabilities.

---

## 🌟 Key Features

1. **📢 Homepage University Notice Board**:
   - Live notice feed for LPU faculty, PhD candidates, and post-graduate scholars.
   - Categorized updates: *Research Grants, Publication Policy, Ethics Committee, Patent Filings, Workshops, PhD Defense*.
   - **Admin Control**: Logged-in admin (`admin@lpu.in`) can create, edit, pin to top, and delete notices with live Supabase database synchronization.

2. **🔎 Literature Search Engine**:
   - Multi-disciplinary paper discovery index across *Computer Science, Biotechnology, Electrical Engineering, Management, and Pharmacy*.
   - Filter by field of study, minimum citation threshold, and year.
   - Quick actions: One-click citation copy, AI paper summarization, and saving to Reference Manager.

3. **📑 Neural Paper Summarizer**:
   - Convert raw abstracts or manuscripts into structured executive summaries, core objectives, methodology breakdowns, key findings, and research limitations.
   - One-click export directly to Notes Workspace.

4. **📚 Multi-Format Citation Generator**:
   - Generate citations according to **APA 7th, MLA 9th, IEEE, Chicago 17th, Harvard, and BibTeX** standard.
   - Single-click copy and file download (`.txt` or `.bib`).

5. **💡 Research Gap Identifier**:
   - Analyzes literature topics to highlight unaddressed research gaps, methodological limitations, novel thesis questions, and **LPU Seed Grant proposal angles**.

6. **📝 Notes & Synthesis Workspace**:
   - Tagged markdown research notebook with project organization, local & Supabase persistence, and `.md` export.

7. **📄 PDF Upload & AI Analyzer**:
   - Upload PDF research manuscripts to automatically parse metadata, page count, estimated reading time, section breakdown, and key concept tags.

8. **🤖 LPU Research AI Co-Pilot**:
   - Interactive academic AI chatbot with preset prompts for statistical test selection, LaTeX table generation, IEEE abstract reviews, and LPU Seed Grant guidance.

9. **📂 Reference Manager**:
   - Personal library for managing research references, grouping into folders, and bulk exporting to `.bib` (BibTeX).

10. **📱 PWA (Progressive Web App)**:
    - Fully installable on Android, iOS, Windows, and macOS devices with offline caching.

---

## 🚀 Step-by-Step Guide: Push to GitHub

Follow these commands to publish your repository to GitHub:

### 1. Initialize Git Repository
```bash
git init
git add .
git commit -m "feat: initial commit of LPU Research Assistant platform"
```

### 2. Create GitHub Remote & Push
```bash
# Rename default branch to main
git branch -M main

# Add your GitHub repository remote URL (replace with your repository link)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/lpu-research-assistant.git

# Push your code to GitHub
git push -u origin main
```

---

## ⚡ Step-by-Step Guide: Deploy on Vercel

Deploying the Next.js app on Vercel takes less than 2 minutes:

### Option A: Via Vercel Dashboard (Recommended)

1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New Project"** -> Select **"Import Git Repository"**.
3. Choose your `lpu-research-assistant` GitHub repository.
4. In the **Environment Variables** section, add the following key-value pairs:
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://your-supabase-project-id.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `your-supabase-anon-key-here`
5. Click **Deploy**. Vercel will build and deploy your app globally with an SSL domain (`https://lpu-research-assistant.vercel.app`).

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Log in and deploy
vercel login
vercel --prod
```

---

## 🛠️ Local Development Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Setup & Launch
```bash
# 1. Clone repository
git clone https://github.com/YOUR_GITHUB_USERNAME/lpu-research-assistant.git
cd lpu-research-assistant

# 2. Install dependencies
npm install

# 3. Setup Environment Variables
cp .env.example .env.local
# Open .env.local and add your Supabase URL & Anon Key

# 4. Start Development Server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 🗄️ Supabase Cloud Database Setup

1. Create a project at [Supabase Cloud](https://supabase.com).
2. Navigate to **SQL Editor** -> Click **New Query**.
3. Paste the contents of `database.sql` into the editor and click **Run**.
4. To create the admin user:
   - Go to **Authentication** -> **Users** -> **Add User** -> **Create User**.
   - Email: `admin@lpu.in`
   - Password: `YourSecretPassword123!`
5. Copy your **Project URL** and **Anon API Key** from **Project Settings** -> **API**, and paste them into your `.env.local` file.

---

## 📜 License & Credits

Developed for **Lovely Professional University (LPU, Punjab, India)**. All university logos and trademarks belong to Lovely Professional University.
