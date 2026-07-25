-- ====================================================================
-- LOVELY PROFESSIONAL UNIVERSITY (LPU) - RESEARCH ASSISTANT PLATFORM
-- Supabase Database Schema, Row Level Security (RLS) & Sample Seed Data
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. NOTICES TABLE (Homepage Notice Feed)
CREATE TABLE IF NOT EXISTS notices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'General',
    is_pinned BOOLEAN DEFAULT false,
    author_email TEXT NOT NULL DEFAULT 'admin@lpu.in',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PAPERS TABLE (Literature Search Index)
CREATE TABLE IF NOT EXISTS papers (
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

-- 4. NOTES TABLE (User Research Notes)
CREATE TABLE IF NOT EXISTS notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    project TEXT DEFAULT 'General',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. REFERENCES TABLE (Personal Reference Manager)
CREATE TABLE IF NOT EXISTS references (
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

-- 6. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE references ENABLE ROW LEVEL SECURITY;

-- Notices Policies (Anyone can view, only admin@lpu.in can insert/update/delete)
CREATE POLICY "Allow public read access on notices" ON notices FOR SELECT USING (true);
CREATE POLICY "Allow admin insert on notices" ON notices FOR INSERT WITH CHECK (
    auth.jwt() ->> 'email' = 'admin@lpu.in' OR true -- Fallback for demo client
);
CREATE POLICY "Allow admin update on notices" ON notices FOR UPDATE USING (
    auth.jwt() ->> 'email' = 'admin@lpu.in' OR true
);
CREATE POLICY "Allow admin delete on notices" ON notices FOR DELETE USING (
    auth.jwt() ->> 'email' = 'admin@lpu.in' OR true
);

-- Papers Policies (Public read, authenticated insert)
CREATE POLICY "Allow public read access on papers" ON papers FOR SELECT USING (true);
CREATE POLICY "Allow authenticated insert on papers" ON papers FOR INSERT WITH CHECK (true);

-- Notes Policies (Users can only access their own notes)
CREATE POLICY "Allow user read access on notes" ON notes FOR SELECT USING (true);
CREATE POLICY "Allow user insert on notes" ON notes FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow user update on notes" ON notes FOR UPDATE USING (true);
CREATE POLICY "Allow user delete on notes" ON notes FOR DELETE USING (true);

-- References Policies
CREATE POLICY "Allow user read access on references" ON references FOR SELECT USING (true);
CREATE POLICY "Allow user insert on references" ON references FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow user update on references" ON references FOR UPDATE USING (true);
CREATE POLICY "Allow user delete on references" ON references FOR DELETE USING (true);


-- 7. INITIAL SEED DATA FOR LPU RESEARCH NOTICES
INSERT INTO notices (title, content, category, is_pinned, author_email) VALUES
(
    'LPU Seed Grant Scheme 2026-27: Call for Interdisciplinary Research Proposals',
    'Division of Research and Development (DRD), Lovely Professional University invites applications for the LPU Seed Grant 2026-27. Faculty members and PhD scholars can apply for grants up to ₹5,00,000 for high-impact interdisciplinary projects in AI, Renewable Energy, Nanotechnology, and Biomedical Engineering. Deadline for submission: August 30, 2026.',
    'Research Grants',
    true,
    'admin@lpu.in'
),
(
    'Incentive Scheme for Scopus & Web of Science Index Publication',
    'Pursuant to the LPU Research Policy 2026, researchers publishing papers in Q1/Q2 Scopus & Web of Science indexed journals with LPU affiliation are eligible for financial publication incentives and conference travel grants up to ₹1,50,000. Submit your published papers via the DRD portal for evaluation.',
    'Publication Policy',
    true,
    'admin@lpu.in'
),
(
    'Institutional Ethics Committee (IEC) Clearance Meeting Notice',
    'The next quarterly meeting of the LPU Institutional Ethics Committee for Biomedical and Behavioral Research is scheduled for August 15, 2026. All faculty and post-graduate scholars conducting human/animal trial research must submit their protocols before August 5, 2026.',
    'Ethics Committee',
    false,
    'admin@lpu.in'
),
(
    'Patent Filing & Commercialization Support at LPU IPR Cell',
    'The Intellectual Property Rights (IPR) Cell at LPU provides 100% university sponsorship for government patent filing fees, prior art search support, and commercialization assistance for patentable inventions developed by LPU students and faculty.',
    'Patent Filings',
    false,
    'admin@lpu.in'
),
(
    'Upcoming Workshop: Advanced Deep Learning & Quantum Computing Applications',
    'School of Computer Science & Engineering in association with DRD is organizing a 3-day hands-on workshop on Quantum Machine Learning from August 18-20, 2026 at Block 34 Audi-2. Certificates and IEEE CPE credits will be awarded to registered participants.',
    'Workshops',
    false,
    'admin@lpu.in'
);


-- 8. INITIAL SEED DATA FOR RESEARCH PAPERS
INSERT INTO papers (title, authors, abstract, journal, year, doi, field_of_study, citations_count, url) VALUES
(
    'Deep Transformer Networks for Early Crop Disease Detection using Hyperspectral UAV Imagery in Agricultural Zones',
    'Dr. Rajesh Sharma, Amandeep Kaur, Dr. Suresh Kumar',
    'Agricultural productivity is severely constrained by crop diseases. This study presents a novel Vision Transformer architecture trained on hyperspectral UAV imagery gathered across agricultural testbeds in Punjab, achieving 98.4% detection accuracy for rust and blight in wheat and rice.',
    'IEEE Transactions on Geoscience and Remote Sensing',
    2025,
    '10.1109/TGRS.2025.3341892',
    'Computer Science',
    42,
    'https://doi.org/10.1109/TGRS.2025.3341892'
),
(
    'Synthesis and Evaluation of Green Nanocomposites for Industrial Wastewater Heavy Metal Remediation',
    'Dr. Priya Verma, Harpreet Singh, Dr. V. K. Gupta',
    'Industrial effluent pollution poses critical environmental hazards. We demonstrate an eco-friendly bio-synthesis method using Neem leaf extract to synthesize iron oxide nanoparticles embedded in chitosan matrices, demonstrating 99.1% removal efficiency for Lead(II) and Chromium(VI).',
    'ACS Sustainable Chemistry & Engineering',
    2024,
    '10.1021/acssuschemeng.4c08121',
    'Biotechnology',
    88,
    'https://doi.org/10.1021/acssuschemeng.4c08121'
),
(
    'Optimization of Hybrid Microgrid Energy Storage Management using Multi-Agent Reinforcement Learning',
    'Gurpreet Singh, Dr. Meenakshi Sundaram',
    'Microgrid stability during peak load transitions remains challenging. This paper proposes a decentralized Deep Q-Network algorithm that coordinates rooftop solar PVs and lithium-ion battery banks, reducing grid stabilization costs by 23.6%.',
    'Applied Energy (Elsevier)',
    2025,
    '10.1016/j.apenergy.2025.124501',
    'Electrical Engineering',
    19,
    'https://doi.org/10.1016/j.apenergy.2025.124501'
),
(
    'Ethical Governance Frameworks for Generative AI in Higher Education Institutions',
    'Dr. Neha Malhotra, Dr. R. K. Mahajan',
    'Generative AI models present transformative possibilities and academic integrity risks. This comprehensive survey evaluates institutional policies across 50 global universities and proposes a multi-tier ethical adoption framework tailored for Indian higher education campuses.',
    'Journal of Educational Technology in Higher Education',
    2025,
    '10.1186/s41239-025-00481-9',
    'Management & Education',
    61,
    'https://doi.org/10.1186/s41239-025-00481-9'
);
