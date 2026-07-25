import { Notice, Paper, Note, ReferenceItem } from '@/types';

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'notice-1',
    title: 'LPU Seed Grant Scheme 2026-27: Call for Interdisciplinary Research Proposals',
    content: 'Division of Research and Development (DRD), Lovely Professional University invites applications for the LPU Seed Grant 2026-27. Faculty members and PhD scholars can apply for grants up to ₹5,00,000 for high-impact interdisciplinary projects in AI, Renewable Energy, Nanotechnology, and Biomedical Engineering. Deadline for submission: August 30, 2026.',
    category: 'Research Grants',
    is_pinned: true,
    author_email: 'admin@lpu.in',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'notice-2',
    title: 'Incentive Scheme for Scopus & Web of Science Index Publication',
    content: 'Pursuant to the LPU Research Policy 2026, researchers publishing papers in Q1/Q2 Scopus & Web of Science indexed journals with LPU affiliation are eligible for financial publication incentives and conference travel grants up to ₹1,50,000. Submit your published papers via the DRD portal for evaluation.',
    category: 'Publication Policy',
    is_pinned: true,
    author_email: 'admin@lpu.in',
    created_at: new Date(Date.now() - 3600000 * 12).toISOString()
  },
  {
    id: 'notice-3',
    title: 'Institutional Ethics Committee (IEC) Clearance Meeting Notice',
    content: 'The next quarterly meeting of the LPU Institutional Ethics Committee for Biomedical and Behavioral Research is scheduled for August 15, 2026. All faculty and post-graduate scholars conducting human/animal trial research must submit their protocols before August 5, 2026.',
    category: 'Ethics Committee',
    is_pinned: false,
    author_email: 'admin@lpu.in',
    created_at: new Date(Date.now() - 3600000 * 36).toISOString()
  },
  {
    id: 'notice-4',
    title: 'Patent Filing & Commercialization Support at LPU IPR Cell',
    content: 'The Intellectual Property Rights (IPR) Cell at LPU provides 100% university sponsorship for government patent filing fees, prior art search support, and commercialization assistance for patentable inventions developed by LPU students and faculty.',
    category: 'Patent Filings',
    is_pinned: false,
    author_email: 'admin@lpu.in',
    created_at: new Date(Date.now() - 3600000 * 72).toISOString()
  },
  {
    id: 'notice-5',
    title: 'Upcoming Workshop: Advanced Deep Learning & Quantum Computing Applications',
    content: 'School of Computer Science & Engineering in association with DRD is organizing a 3-day hands-on workshop on Quantum Machine Learning from August 18-20, 2026 at Block 34 Audi-2. Certificates and IEEE CPE credits will be awarded to registered participants.',
    category: 'Workshops',
    is_pinned: false,
    author_email: 'admin@lpu.in',
    created_at: new Date(Date.now() - 3600000 * 96).toISOString()
  }
];

export const MOCK_PAPERS: Paper[] = [
  {
    id: 'paper-1',
    title: 'Deep Transformer Networks for Early Crop Disease Detection using Hyperspectral UAV Imagery in Agricultural Zones',
    authors: 'Dr. Rajesh Sharma, Amandeep Kaur, Dr. Suresh Kumar',
    abstract: 'Agricultural productivity in northern India is severely constrained by early-stage crop diseases. This study presents a novel Vision Transformer architecture trained on hyperspectral UAV imagery gathered across agricultural testbeds in Punjab, achieving 98.4% detection accuracy for rust and blight in wheat and rice crops.',
    journal: 'IEEE Transactions on Geoscience and Remote Sensing',
    year: 2025,
    doi: '10.1109/TGRS.2025.3341892',
    field_of_study: 'Computer Science',
    citations_count: 42,
    url: 'https://doi.org/10.1109/TGRS.2025.3341892'
  },
  {
    id: 'paper-2',
    title: 'Synthesis and Evaluation of Green Nanocomposites for Industrial Wastewater Heavy Metal Remediation',
    authors: 'Dr. Priya Verma, Harpreet Singh, Dr. V. K. Gupta',
    abstract: 'Industrial effluent pollution poses critical environmental hazards to water bodies in Punjab. We demonstrate an eco-friendly bio-synthesis method using Neem leaf extract to synthesize iron oxide nanoparticles embedded in chitosan matrices, demonstrating 99.1% removal efficiency for Lead(II) and Chromium(VI).',
    journal: 'ACS Sustainable Chemistry & Engineering',
    year: 2024,
    doi: '10.1021/acssuschemeng.4c08121',
    field_of_study: 'Biotechnology',
    citations_count: 88,
    url: 'https://doi.org/10.1021/acssuschemeng.4c08121'
  },
  {
    id: 'paper-3',
    title: 'Optimization of Hybrid Microgrid Energy Storage Management using Multi-Agent Reinforcement Learning',
    authors: 'Gurpreet Singh, Dr. Meenakshi Sundaram',
    abstract: 'Microgrid stability during peak load transitions remains challenging in rural distribution grids. This paper proposes a decentralized Deep Q-Network algorithm that coordinates rooftop solar PVs and lithium-ion battery banks, reducing grid stabilization costs by 23.6%.',
    journal: 'Applied Energy (Elsevier)',
    year: 2025,
    doi: '10.1016/j.apenergy.2025.124501',
    field_of_study: 'Electrical Engineering',
    citations_count: 19,
    url: 'https://doi.org/10.1016/j.apenergy.2025.124501'
  },
  {
    id: 'paper-4',
    title: 'Ethical Governance Frameworks for Generative AI in Higher Education Institutions',
    authors: 'Dr. Neha Malhotra, Dr. R. K. Mahajan',
    abstract: 'Generative AI models present transformative possibilities and academic integrity risks. This comprehensive survey evaluates institutional policies across 50 global universities and proposes a multi-tier ethical adoption framework tailored for Indian higher education campuses.',
    journal: 'Journal of Educational Technology in Higher Education',
    year: 2025,
    doi: '10.1186/s41239-025-00481-9',
    field_of_study: 'Management & Education',
    citations_count: 61,
    url: 'https://doi.org/10.1186/s41239-025-00481-9'
  },
  {
    id: 'paper-5',
    title: 'Targeted Drug Delivery Systems using Biodegradable Polymeric Nanoparticles for Triple-Negative Breast Cancer',
    authors: 'Dr. Simranjeet Kaur, Dr. Vikas Anand',
    abstract: 'Triple-negative breast cancer exhibits high metastasis rates and poor prognosis with standard chemotherapy. We engineer folate-functionalized PLGA-PEG nanoparticles encapsulating paclitaxel, exhibiting enhanced cytotoxicity in vitro and minimal systemic toxicity.',
    journal: 'International Journal of Pharmaceutics',
    year: 2024,
    doi: '10.1016/j.ijpharm.2024.123901',
    field_of_study: 'Pharmacy',
    citations_count: 53,
    url: 'https://doi.org/10.1016/j.ijpharm.2024.123901'
  }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'note-1',
    user_email: 'scholar@lpu.in',
    title: 'Literature Review Highlights - Deep Learning in Precision Ag',
    content: `## Key Takeaways from Recent Literature
- Vision Transformers (ViT) out-perform standard ResNet models on multispectral imagery by ~4.2% accuracy.
- Core bottleneck: High computational cost during inference on edge UAV devices.
- Action Item: Explore model quantization and MobileViT lightweight architectures for LPU Seed Grant proposal.`,
    tags: ['Literature Review', 'Deep Learning', 'Agriculture'],
    project: 'LPU Seed Grant 2026',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'note-2',
    user_email: 'scholar@lpu.in',
    title: 'Methodology Outline for Nanoparticle Synthesis',
    content: `## Experimental Protocol
1. Prepare 50ml fresh Azadirachta indica (Neem) leaf aqueous extract (10% w/v).
2. Mix with 0.1 M FeCl3 solution under constant magnetic stirring at 60°C for 2 hours.
3. Observe color transition from light yellow to intense dark brown.
4. Centrifuge at 10,000 RPM for 15 min and wash thrice with deionized water.`,
    tags: ['Nanotechnology', 'Protocol', 'Lab Work'],
    project: 'Green Nanocomposites',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

export const INITIAL_REFERENCES: ReferenceItem[] = [
  {
    id: 'ref-1',
    user_email: 'scholar@lpu.in',
    title: 'Deep Transformer Networks for Early Crop Disease Detection using Hyperspectral UAV Imagery in Agricultural Zones',
    authors: 'Sharma, R., Kaur, A., & Kumar, S.',
    journal: 'IEEE Transactions on Geoscience and Remote Sensing',
    year: 2025,
    volume: '63',
    issue: '4',
    pages: '1021-1034',
    doi: '10.1109/TGRS.2025.3341892',
    url: 'https://doi.org/10.1109/TGRS.2025.3341892',
    citation_style: 'APA',
    folder: 'PhD Chapter 2',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'ref-2',
    user_email: 'scholar@lpu.in',
    title: 'Synthesis and Evaluation of Green Nanocomposites for Industrial Wastewater Heavy Metal Remediation',
    authors: 'Verma, P., Singh, H., & Gupta, V. K.',
    journal: 'ACS Sustainable Chemistry & Engineering',
    year: 2024,
    volume: '12',
    issue: '8',
    pages: '3150-3162',
    doi: '10.1021/acssuschemeng.4c08121',
    url: 'https://doi.org/10.1021/acssuschemeng.4c08121',
    citation_style: 'APA',
    folder: 'Water Remediation Project',
    created_at: new Date(Date.now() - 86400000 * 6).toISOString()
  }
];
