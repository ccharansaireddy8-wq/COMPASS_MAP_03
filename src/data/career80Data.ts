import { ALL_SECTORS, DEEP_DIVE_OVERRIDES, type FlatSector } from './taxonomy';

export interface SectorComparisonRow {
  sectorName: string;
  clusterId: string;
  clusterName: string;
  entryPay: string;
  midPay: string;
  codingDepth: string;
  deskVsField: string;
  workReality: string;
  firstProof: string;
  coreRisk: string;
}

export interface RoleFlashcardData {
  realDay: {
    title: string;
    schedule: string[];
    environmentNote: string;
  };
  payAndRisk: {
    entryBand: string;
    midBand: string;
    primaryRisk: string;
    realityCheck: string;
  };
  firstProof: {
    deliverable: string;
    timebox: string;
    portfolioTip: string;
  };
}

export interface RealityStageMetrics {
  salariedPay: string;
  freelancePay: string;
  salariedStability: string;
  freelanceRisk: string;
  weeklyHours: string;
  keyMilestone: string;
}

export interface SectorMediaClip {
  id: string;
  kind: 'video' | 'podcast' | 'article';
  title: string;
  creator: string;
  duration: string;
  tldr: string;
  timestamps?: Array<{ time: string; topic: string }>;
  bullets?: string[];
  youtubeId?: string;
  externalUrl: string;
  isFreeSample?: boolean;
}

export interface SectorFaqPreview {
  q: string;
  a: string;
}

export interface ChecklistWeekItem {
  week: string;
  phase: 'Foundations' | 'Build & Practice' | 'Proof & Outreach';
  task: string;
}

/**
 * Exact 10-Sector Ready-to-Use Comparison Matrix from the Founder Playbook Appendix (Page 8),
 * normalized to match CompassMap sector names cleanly.
 */
export const PLAYBOOK_COMPARATOR_OVERRIDES: Record<
  string,
  Omit<SectorComparisonRow, 'sectorName' | 'clusterId' | 'clusterName'>
> = {
  'UI/UX & Graphic Design': {
    entryPay: '₹4.0–8.5 LPA',
    midPay: '₹12–26+ LPA',
    codingDepth: 'Low (HTML/CSS & tokens bonus)',
    deskVsField: '85% Studio / Remote Desk · 15% User Interviews',
    workReality: 'Remote/Hybrid product & agency desks; regular hours',
    firstProof: '3 real Figma case studies with usability logic',
    coreRisk: 'Portfolio clones lacking real problem-solving metrics',
  },
  'Gaming & Esports': {
    entryPay: '₹3.6–7.5 LPA',
    midPay: '₹10–25+ LPA',
    codingDepth: 'High (C# / C++ / Unity / Unreal)',
    deskVsField: '90% Dev Desk / QA Lab · 10% Event LANs',
    workReality: 'Studio sprints / remote Unity-Unreal dev; QA shifts early',
    firstProof: '1 playable Unity/Unreal build on itch.io',
    coreRisk: 'Studio launch crunch & mobile layoff cycles',
  },
  'VFX & Post-Production': {
    entryPay: '₹2.4–5.0 LPA',
    midPay: '₹9–22+ LPA',
    codingDepth: 'Medium (Python / VEX scripting in Houdini)',
    deskVsField: '95% Darkened Grading & Comp Suites',
    workReality: 'Darkened studio suites; delivery spikes near film releases',
    firstProof: '60-sec Nuke/Houdini before-after breakdown reel',
    coreRisk: 'Roto entry stagnation & global shoot delays',
  },
  'Animation Industry': {
    entryPay: '₹2.4–4.8 LPA',
    midPay: '₹8–20+ LPA',
    codingDepth: 'Low–Medium (Rigging tools / Maya Python)',
    deskVsField: '95% Workstation Tablet Desk · 5% Motion Lab',
    workReality: 'Weekly studio shot quotas; ergonomic tablet craft',
    firstProof: '60-sec Dialogue Acting & Weight Reel',
    coreRisk: 'RSI wrist strain & episodic contract gaps',
  },
  'Film Industry': {
    entryPay: '₹1.8–4.5 LPA (AD stipends)',
    midPay: '₹10–30+ LPA (project fees)',
    codingDepth: 'None (Scheduling / Call Sheets)',
    deskVsField: '20% Prep Office · 80% Outdoor & Set Locations',
    workReality: '12–14 hr outdoor location shoots + irregular breaks',
    firstProof: 'Tight 6-min short film + verified set credits',
    coreRisk: 'Feast-or-famine cashflow & unpaid intern traps',
  },
  'Music Industry': {
    entryPay: '₹2.4–5.0 LPA (hybrid gig stack)',
    midPay: '₹8–24+ LPA (jingles/tour/sync)',
    codingDepth: 'Low (DAW / MaxMSP optional)',
    deskVsField: '55% Studio Tracking · 45% Live Tour Travel',
    workReality: 'Nocturnal studio tracking + winter live tour travel',
    firstProof: '3 finished mixed masters + clean split sheets',
    coreRisk: 'Tiny per-stream payouts & predatory buyouts',
  },
  'Sound Engineering & Acoustics': {
    entryPay: '₹2.8–5.5 LPA',
    midPay: '₹9–22+ LPA',
    codingDepth: 'Low–Medium (DSP / Acoustic measurement)',
    deskVsField: '50% Mix Console / Suite · 50% Sets / Live FOH',
    workReality: 'On-set sync capture, Foley pits, or live PA concerts',
    firstProof: 'Before/after Atmos mix or clean film scene replace',
    coreRisk: 'Hearing fatigue >85 dB SPL if unmonitored',
  },
  'Fine Arts': {
    entryPay: '₹2.4–5.0 LPA (curators/teachers)',
    midPay: '₹7–20+ LPA (schools/museums/sales)',
    codingDepth: 'None (Archiving & digital catalogs)',
    deskVsField: '70% Solitary Studio · 30% Galleries & Installations',
    workReality: 'Solitary studio practice or structured museum/IB labs',
    firstProof: '10 cohesive documented archival works + statement',
    coreRisk: 'Unpredictable collector sales & 40–50% gallery cuts',
  },
  'OTT & Creator Economy': {
    entryPay: '₹3.6–7.0 LPA (associate roles)',
    midPay: '₹10–28+ LPA (producers/creators)',
    codingDepth: 'Low (Analytics & retention hooks)',
    deskVsField: '65% Writers’ Room / Edit Bay · 35% Shoot Floor',
    workReality: 'Fast viral retention sprints & writers’ room cycles',
    firstProof: 'Retention breakdown case + 3 shipped pilot scripts',
    coreRisk: 'Algorithm shocks & ASCI #Ad compliance fines',
  },
  'Mechanical Engineering': {
    entryPay: '₹4.0–8.0 LPA (Adecco 2026)',
    midPay: '₹10–25+ LPA',
    codingDepth: 'Medium (MATLAB / Python / FEA scripts)',
    deskVsField: '55% CAD R&D Desk · 45% Plant Shop-Floor / EV Tracks',
    workReality: 'CAD R&D desks, plant shop-floors, EV test tracks',
    firstProof: 'Tested CAD+FEA bracket or physical EV rig case study',
    coreRisk: 'Unvalidated CAD models without physical tolerances',
  },
  'Civil Engineering': {
    entryPay: '₹2.8–6.5 LPA (₹5.5–8.5L Tier-1 EPC GETs)',
    midPay: '₹6.5–15.0+ LPA (BIM / Highway / Geotech / QS)',
    codingDepth: 'Low–Medium (AutoCAD / Revit BIM / STAAD / P6)',
    deskVsField: '45% Design & BIM Desk · 55% EPC Site / Highway Corridors',
    workReality: 'Early site-execution shifts, monsoon concrete QA or BIM/FEA design offices',
    firstProof: 'Complete G+4 RCC STAAD/ETABS model + Revit BIM + BBS/BOQ package',
    coreRisk: 'Low unorganised-contractor pay & tough site travel without BIM/GATE edge',
  },
  'VLSI & Semiconductor Design': {
    entryPay: '₹6.5–16.0 LPA',
    midPay: '₹22–55+ LPA',
    codingDepth: 'High (Verilog / SystemVerilog / TCL)',
    deskVsField: '90% Lab & EDA Workstation · 10% Silicon Bring-up',
    workReality: 'EDA tool regression runs, RTL debug, tape-out deadlines',
    firstProof: 'Open-source RISC-V module + UVM verification testbench',
    coreRisk: 'Requires deep digital logic rigor & M.Tech/strong internships',
  },
  'Cyber Security': {
    entryPay: '₹4.2–8.5 LPA',
    midPay: '₹14–35+ LPA',
    codingDepth: 'Medium–High (Python / Bash / Log Query)',
    deskVsField: '85% SOC / Cloud Security Desk · 15% On-Site Audits',
    workReality: 'Incident triage shifts (SOC) or structured VAPT sprints',
    firstProof: 'Documented lab CTF/OWASP write-ups + SIEM home lab',
    coreRisk: 'Certification treadmill without hands-on network depth',
  },
  'Artificial Intelligence': {
    entryPay: '₹6.0–10.0 LPA (GCC/Product ₹14L+)',
    midPay: '₹14–32+ LPA',
    codingDepth: 'Very High (PyTorch / Python / CUDA C++)',
    deskVsField: '95% R&D & GPU Workstation Desk · 5% Stakeholder Syncs',
    workReality: 'Training runs, eval harness debugging & inference latency tuning',
    firstProof: 'Fine-tuned model + reproducible offline benchmark & FastAPI/vLLM deploy',
    coreRisk: 'Thin API-wrapper skills quickly commoditised without math/systems depth',
  },
  'Generative AI & LLMs': {
    entryPay: '₹6.0–10.0 LPA',
    midPay: '₹15–34+ LPA',
    codingDepth: 'High (Python / Hybrid RAG / vLLM / Evals)',
    deskVsField: '95% Product Engineering Desk · 5% Enterprise Discovery',
    workReality: 'Retrieval tuning, hallucination eval harnesses & prompt-to-code pipelines',
    firstProof: 'Hybrid BM25+vector RAG service with automated accuracy/cost eval suite',
    coreRisk: 'Brittle prompt demos without retrieval precision, evals, or latency budgets',
  },
  'Computer Vision': {
    entryPay: '₹5.0–9.0 LPA',
    midPay: '₹14–32+ LPA',
    codingDepth: 'High (PyTorch / OpenCV / C++ TensorRT)',
    deskVsField: '80% Vision Lab & Workstation · 20% Camera/Testbed Calibration',
    workReality: 'Hard-negative curation, lighting edge-case fixes & edge FPS profiling',
    firstProof: 'Quantized INT8 TensorRT/ONNX video pipeline with measured mAP & FPS',
    coreRisk: 'Stuck in basic webcam YOLO scripts without C++ or camera geometry',
  },
  'MLOps': {
    entryPay: '₹6.0–11.0 LPA',
    midPay: '₹15–34+ LPA',
    codingDepth: 'High (Kubernetes / Python / Triton / CI-CT)',
    deskVsField: '95% Infra & Terminal Desk · 5% On-Call Incident Reviews',
    workReality: 'Multi-GPU serving pipelines, model drift alerts & compute FinOps',
    firstProof: 'Automated Kubernetes model deploy + Prometheus drift & latency alerts',
    coreRisk: 'Pure YAML clicking without understanding Linux networking or GPU memory',
  },
  'Big Data Engineering': {
    entryPay: '₹5.0–9.0 LPA',
    midPay: '₹12–28+ LPA',
    codingDepth: 'High (SQL / Spark / Kafka / dbt)',
    deskVsField: '95% Data Platform Desk · 5% Stakeholder Schema Reviews',
    workReality: 'Idempotent pipeline builds, CDC streaming lag triage & warehouse FinOps',
    firstProof: 'Kafka-to-Iceberg streaming lakehouse with dbt schema tests & cost metrics',
    coreRisk: 'Obsolete GUI ETL skills unable to tune partitioning or query plans',
  },
  'Natural Language Processing': {
    entryPay: '₹6.0–10.0 LPA',
    midPay: '₹14–32+ LPA',
    codingDepth: 'High (Python / Search IR / Speech ASR)',
    deskVsField: '95% Research & Search Engineering Desk · 5% Domain Reviews',
    workReality: 'Search ranking experiments, Indic code-mixed speech/text cleaning & evals',
    firstProof: 'Domain hybrid-search ranker or Indic ASR pipeline with NDCG/WER gains',
    coreRisk: 'Generic English chatbot wrappers where Indic/IR precision actually wins',
  },
  'Information Science & Engineering (ISE)': {
    entryPay: '₹3.5–6.5 LPA (Product ₹10–20L)',
    midPay: '₹10–28+ LPA',
    codingDepth: 'Very High (Java / Go / TypeScript / SQL)',
    deskVsField: '95% Software Engineering Desk · 5% Sprint Design Reviews',
    workReality: 'Backend APIs, database query tuning, code reviews & production on-call',
    firstProof: 'Concurrent networked service with load-test benchmarks & clean SQL indexing',
    coreRisk: 'Service-firm CRUD stagnation without DSA, OS, and DB internals depth',
  },
  'Cloud Computing': {
    entryPay: '₹4.0–7.5 LPA',
    midPay: '₹12–26+ LPA',
    codingDepth: 'Medium–High (Terraform / IAM / Networking)',
    deskVsField: '95% Cloud Infra & Console Desk · 5% Client Architecture Syncs',
    workReality: 'Terraform IaC pull requests, VPC peering, IAM hardening & FinOps audits',
    firstProof: 'Multi-tier VPC + Kubernetes Terraform repo with policy-as-code & cost math',
    coreRisk: 'Manual console clicking with zero CIDR networking or IaC automation',
  },
  'SaaS Platforms': {
    entryPay: '₹7.0–15.0 LPA',
    midPay: '₹15–32+ LPA + ESOPs',
    codingDepth: 'High (TypeScript / Postgres RLS / Billing)',
    deskVsField: '95% Product & Code Desk · 5% Customer Calls',
    workReality: 'Shipping multi-tenant features, SSO/SCIM workflows & webhook idempotency',
    firstProof: 'Multi-tenant SaaS workspace with Postgres RLS, RBAC & idempotent billing',
    coreRisk: 'Building UI screens without owning tenant isolation or billing edge cases',
  },
  'DevOps & SRE': {
    entryPay: '₹4.5–7.0 LPA (Product SRE ₹12L+)',
    midPay: '₹12–25+ LPA',
    codingDepth: 'High (Go / Python / Linux / Kubernetes)',
    deskVsField: '92% Platform & Reliability Desk · 8% Rotating On-Call',
    workReality: 'GitOps release pipelines, SLO error-budget alerts & MTTR incident debug',
    firstProof: 'ArgoCD GitOps setup with OpenTelemetry traces & documented post-mortem',
    coreRisk: 'L1 ticket release operator trap without software & Linux debugging depth',
  },
  'Web3 & Blockchain': {
    entryPay: '₹5.0–9.0 LPA',
    midPay: '₹12–28+ LPA',
    codingDepth: 'Very High (Solidity / Rust / Foundry / ZK)',
    deskVsField: '98% Remote Protocol & Audit Desk · 2% Ecosystem Summits',
    workReality: 'Invariant fuzzing, smart-contract security reviews & Rust/Go node code',
    firstProof: 'Foundry invariant-tested contract suite + public contest audit report',
    coreRisk: 'Zero tolerance for smart-contract exploits; token hype vs core systems skill',
  },
  'Full-Stack Development': {
    entryPay: '₹3.5–6.0 LPA (Product ₹10L+)',
    midPay: '₹10–22+ LPA',
    codingDepth: 'High (TypeScript / React / Postgres / APIs)',
    deskVsField: '95% Product Engineering Desk · 5% Design/PM Reviews',
    workReality: 'End-to-end feature shipping, Web Vitals speed, SQL tuning & auth hygiene',
    firstProof: 'Deployed TypeScript + Postgres app with WCAG checks & Playwright E2E',
    coreRisk: 'Generic MERN clone crowd without relational tuning or security hygiene',
  },
  'Quantum Computing': {
    entryPay: '₹8.0–16.0 LPA (JRF ₹37–42k/mo)',
    midPay: '₹20–45+ LPA (Ph.D./R&D)',
    codingDepth: 'High (Qiskit / C++ / Rust / FPGA)',
    deskVsField: '70% HPC Simulation Desk · 30% Cryo/Photonics Optical Lab',
    workReality: 'QEC decoder research, transpiler C++ optimisation & FPGA pulse control',
    firstProof: 'QEC decoder / tensor-network benchmark repo or FPGA/QKD lab study',
    coreRisk: 'Long Ph.D./M.Tech research horizon; thin market for shallow Qiskit wrappers',
  },
  'Ethical Hacking & Pen-Testing': {
    entryPay: '₹4.5–7.5 LPA',
    midPay: '₹12–24+ LPA',
    codingDepth: 'Medium–High (Python / Go / Burp / Frida)',
    deskVsField: '85% Testing Lab & Desk · 15% On-Site Red Team Engagements',
    workReality: 'Scoped API logic chaining, AD pivoting & crisp remediation reports',
    firstProof: 'Verified legal lab write-ups + 2 redacted VAPT remediation reports',
    coreRisk: 'Automated Burp/Nessus scanning stagnation or out-of-scope legal errors',
  },
  'Cryptography': {
    entryPay: '₹8.0–16.0 LPA',
    midPay: '₹18–38+ LPA',
    codingDepth: 'Very High (Rust / C / Math Proofs / PKI)',
    deskVsField: '90% Protocol & Math Desk · 10% Hardware Side-Channel Bench',
    workReality: 'Constant-time PQC implementations, HSM/PKI integration & protocol proofs',
    firstProof: 'Constant-time Rust/C crypto module or ProVerif formal handshake check',
    coreRisk: 'Severe security failures if timing leaks or non-standard primitives ship',
  },
  'Edge Computing': {
    entryPay: '₹4.5–8.5 LPA',
    midPay: '₹12–26+ LPA',
    codingDepth: 'High (Embedded Linux / C++ / Rust / K3s)',
    deskVsField: '75% Systems Workstation · 25% Hardware Gateway & Sensor Rig',
    workReality: 'Yocto builds, quantized NPU models, OTA rollback tests & brownout debug',
    firstProof: 'Local-first quantized edge inference + atomic A/B OTA failover demo',
    coreRisk: 'Assuming stable cloud fibre & infinite RAM on constrained edge hardware',
  },
  'Extended Reality (AR/VR/XR)': {
    entryPay: '₹2.5–5.5 LPA (C++/Shaders ₹7–18L)',
    midPay: '₹7–18+ LPA (Silicon GCC higher)',
    codingDepth: 'High (Unity C# / UE5 C++ / HLSL)',
    deskVsField: '80% 3D Workstation & Headset · 20% On-Site Motion/CAD Capture',
    workReality: 'Hitting locked 90Hz headset frame times, shaders & CAD digital twins',
    firstProof: 'Locked-90fps OpenXR/WebXR build + RenderDoc frame-time breakdown',
    coreRisk: 'Agency asset-flip stagnation without C++, shaders, or GPU frame profiling',
  },
  'Fashion Sector (Clothing & Design)': {
    entryPay: '₹3.0–6.0 LPA',
    midPay: '₹10–24+ LPA',
    codingDepth: 'Low (CLO3D / CAD patterns)',
    deskVsField: '50% Pattern Studio · 50% Mills, Karigar Units & Shows',
    workReality: 'Tight seasonal sample deadlines, mill sourcing & fit trials',
    firstProof: '6-look cohesive capsule collection + tech pack specs',
    coreRisk: 'Inventory deadstock risk in early solo D2C labels',
  },
  'Investing': {
    entryPay: '₹4.5–9.5 LPA',
    midPay: '₹15–45+ LPA',
    codingDepth: 'Medium (Excel / Financial Modeling / Python)',
    deskVsField: '85% Research Desk · 15% Management Calls & Plants',
    workReality: 'Earnings season sprints, concall notes & valuation models',
    firstProof: '3 public 10-page Equity Research initiation notes',
    coreRisk: 'Track-record scrutiny; NISM XV & SEBI rules mandatory for advisory',
  },
  'Stock Trading': {
    entryPay: '₹3.5–7.5 LPA (prop desk) / Variable solo',
    midPay: '₹12–40+ LPA (risk-adjusted)',
    codingDepth: 'Medium–High (Python backtesting / Options math)',
    deskVsField: '98% Live Market Screens (09:00–15:30 IST)',
    workReality: 'High-discipline market hours, strict drawdown journaling',
    firstProof: '100-trade verified journal + NISM Series VIII certification',
    coreRisk: 'SEBI studies show 9/10 individual F&O traders lose net capital',
  },
};

function getClusterBaseBands(sector: FlatSector): {
  entryPay: string;
  midPay: string;
  codingDepth: string;
  deskVsField: string;
} {
  switch (sector.clusterId) {
    case 'A':
      return {
        entryPay: '₹4.5–10.0 LPA',
        midPay: '₹15–42+ LPA',
        codingDepth: 'High (Python / Algorithms / Systems)',
        deskVsField: '90% Engineering Desk · 10% Sprint Rooms',
      };
    case 'B':
      return {
        entryPay: '₹4.0–9.0 LPA',
        midPay: '₹12–34+ LPA',
        codingDepth: 'Medium–High (CAD / Embedded C / MATLAB)',
        deskVsField: '60% R&D Desk · 40% Prototyping Lab / Plant',
      };
    case 'C':
      return {
        entryPay: '₹3.8–7.5 LPA',
        midPay: '₹10–26+ LPA',
        codingDepth: 'Low–Medium (GIS / AutoCAD / Field Telemetry)',
        deskVsField: '40% Planning Desk · 60% Field / Site Visits',
      };
    case 'D':
      return {
        entryPay: '₹3.5–7.0 LPA',
        midPay: '₹10–25+ LPA',
        codingDepth: 'Low–Medium (Lab LIMS / Bio-informatics / QA)',
        deskVsField: '45% Documentation · 55% Wet Lab / Cleanroom',
      };
    case 'E':
      return {
        entryPay: '₹4.2–9.5 LPA',
        midPay: '₹14–38+ LPA',
        codingDepth: 'Medium (Financial Modeling / SQL / Python)',
        deskVsField: '85% Analytical Desk · 15% Client Reviews',
      };
    case 'F':
      return {
        entryPay: '₹2.8–6.0 LPA',
        midPay: '₹9–24+ LPA',
        codingDepth: 'Low (Creative / Production Tooling)',
        deskVsField: '65% Studio / Client Floor · 35% On-Site Shoots',
      };
    case 'G':
      return {
        entryPay: '₹3.0–6.0 LPA',
        midPay: '₹8–22+ LPA',
        codingDepth: 'Low (Operations ERP / Sensor Telemetry)',
        deskVsField: '35% Ops Office · 65% Farm / Kitchen / Hospitality Floor',
      };
    case 'H':
    default:
      return {
        entryPay: '₹4.5–8.5 LPA (Level 6–10 Pay Matrix)',
        midPay: '₹12–28+ LPA + Govt Perks',
        codingDepth: 'Low (Policy / Legal / Regulatory Drafting)',
        deskVsField: '65% Secretariat / Tribunal · 35% District Field Inspection',
      };
  }
}

export function getSectorComparisonRow(sectorName: string): SectorComparisonRow {
  const sector = ALL_SECTORS.find((s) => s.name === sectorName) || ALL_SECTORS[0];
  const playbookRow = PLAYBOOK_COMPARATOR_OVERRIDES[sector.name];
  if (playbookRow) {
    return {
      sectorName: sector.name,
      clusterId: sector.clusterId,
      clusterName: sector.clusterName,
      ...playbookRow,
    };
  }

  const base = getClusterBaseBands(sector);
  const override = DEEP_DIVE_OVERRIDES[sector.name];

  const firstProof = override
    ? override.privateTrack.proof
    : `1 documented applied case study or prototype in ${sector.subcategory}`;

  const coreRisk =
    sector.exam === 'high'
      ? 'Long 12–24 month national exam competition without a private Plan-B portfolio'
      : sector.type === 'niche'
      ? 'Smaller initial job volume in Tier-2/3 cities; requires targeted niche proof'
      : 'Generic degree saturation unless differentiated by verifiable real-world work';

  return {
    sectorName: sector.name,
    clusterId: sector.clusterId,
    clusterName: sector.clusterName,
    entryPay: base.entryPay,
    midPay: base.midPay,
    codingDepth: base.codingDepth,
    deskVsField: base.deskVsField,
    workReality: `${sector.env} workflows across ${sector.subcategory}`,
    firstProof,
    coreRisk,
  };
}

export function getSuggestedComparePartner(sectorName: string): string {
  const pairMap: Record<string, string> = {
    'Artificial Intelligence': 'Data Science',
    'Data Science': 'Artificial Intelligence',
    'Mathematics and Computing': 'Artificial Intelligence',
    'Generative AI & LLMs': 'MLOps',
    'Computer Vision': 'Edge Computing',
    'MLOps': 'DevOps & SRE',
    'Big Data Engineering': 'Data Science',
    'Natural Language Processing': 'Generative AI & LLMs',
    'Information Science & Engineering (ISE)': 'Full-Stack Development',
    'Cloud Computing': 'DevOps & SRE',
    'SaaS Platforms': 'Full-Stack Development',
    'DevOps & SRE': 'Cloud Computing',
    'Web3 & Blockchain': 'Cryptography',
    'Full-Stack Development': 'SaaS Platforms',
    'UI/UX & Graphic Design': 'Animation Industry',
    'Animation Industry': 'VFX & Post-Production',
    'VFX & Post-Production': 'Mechanical Engineering',
    'Gaming & Esports': 'UI/UX & Graphic Design',
    'Film Industry': 'OTT & Creator Economy',
    'Music Industry': 'Sound Engineering & Acoustics',
    'Sound Engineering & Acoustics': 'Music Industry',
    'Fine Arts': 'UI/UX & Graphic Design',
    'OTT & Creator Economy': 'Film Industry',
    'Mechanical Engineering': 'Civil Engineering',
    'Civil Engineering': 'Mechanical Engineering',
    'VLSI & Semiconductor Design': 'Embedded Systems',
    'Cyber Security': 'Ethical Hacking & Pen-Testing',
    'Ethical Hacking & Pen-Testing': 'Cyber Security',
    'Quantum Computing': 'Cryptography',
    'Cryptography': 'Quantum Computing',
    'Edge Computing': 'Computer Vision',
    'Extended Reality (AR/VR/XR)': 'Gaming & Esports',
    'Investing': 'Stock Trading',
    'Stock Trading': 'Investing',
    'Fashion Sector (Clothing & Design)': 'UI/UX & Graphic Design',
  };
  if (pairMap[sectorName] && ALL_SECTORS.some((s) => s.name === pairMap[sectorName])) {
    return pairMap[sectorName];
  }
  const sec = ALL_SECTORS.find((s) => s.name === sectorName) || ALL_SECTORS[0];
  const sibling = ALL_SECTORS.find((s) => s.clusterId === sec.clusterId && s.name !== sec.name);
  return sibling ? sibling.name : 'UI/UX & Graphic Design';
}

export function getRoleFlashcards(sector: FlatSector): RoleFlashcardData {
  const row = getSectorComparisonRow(sector.name);
  const override = DEEP_DIVE_OVERRIDES[sector.name];
  const primaryRoles = override?.privateTrack.roles || `${sector.name} Analyst, Associate, Domain Specialist`;

  return {
    realDay: {
      title: `A Real Tuesday in ${sector.name}`,
      schedule: [
        `09:30 · Review active queue & priority tasks inside ${sector.env.toLowerCase()} workflows`,
        `11:30 · Deep execution block (${primaryRoles.split(',')[0].trim()}) with peer/lead review`,
        `15:00 · Cross-check constraints, client/compliance feedback & documentation`,
        `17:30 · Log measurable outputs & prepare next-day blockers`,
      ],
      environmentNote: row.workReality,
    },
    payAndRisk: {
      entryBand: row.entryPay,
      midBand: row.midPay,
      primaryRisk: row.coreRisk,
      realityCheck:
        sector.exam === 'high'
          ? 'Govt/PSU tracks demand 12–24 months of exam discipline alongside a private skill safety net.'
          : 'Entry packages vary sharply by city tier, portfolio quality, and verified internship output.',
    },
    firstProof: {
      deliverable: row.firstProof,
      timebox: 'Buildable in 6–12 focused weeks before applying',
      portfolioTip:
        override?.privateTrack.skills ||
        `Pair core ${sector.subcategory} fundamentals with 1 quantified before/after outcome.`,
    },
  };
}

export function getRealitySliderMetrics(
  sector: FlatSector,
  expStage: 0 | 1 | 2,
  workMode: 'salaried' | 'freelance'
): RealityStageMetrics {
  const row = getSectorComparisonRow(sector.name);
  const isTechOrFin = sector.clusterId === 'A' || sector.clusterId === 'B' || sector.clusterId === 'E';

  if (expStage === 0) {
    return {
      salariedPay: row.entryPay,
      freelancePay: isTechOrFin ? '₹18k–₹45k/mo (irregular projects)' : '₹15k–₹35k/mo (gigs/retainers)',
      salariedStability: 'Predictable monthly payroll (1st–7th); structured mentorship',
      freelanceRisk: 'High invoice delay risk (30–60 days); zero paid leave; must self-source leads',
      weeklyHours: workMode === 'salaried' ? '42–48 hrs/week' : '50–58 hrs/week (including pitching)',
      keyMilestone: 'Ship 2–3 verifiable portfolio pieces & survive first 6 months of real feedback loops',
    };
  }

  if (expStage === 1) {
    return {
      salariedPay: row.midPay,
      freelancePay: isTechOrFin ? '₹60k–₹1.6L/mo (retainer + audits)' : '₹45k–₹1.2L/mo (boutique clients)',
      salariedStability: 'Health cover + bonuses; specialization depth drives hikes',
      freelanceRisk: 'Cashflow swings between quarters; needs 4-month emergency runway + GST compliance',
      weeklyHours: workMode === 'salaried' ? '45–50 hrs/week' : '40–55 hrs/week (boom/bust cycles)',
      keyMilestone: 'Own end-to-end delivery for a full product, campaign, plant module, or client account',
    };
  }

  return {
    salariedPay: isTechOrFin ? '₹24–60+ LPA (Lead / Principal)' : '₹18–45+ LPA (Director / Head)',
    freelancePay: '₹1.5L–₹5L+/mo (Agency / Fractional Practice)',
    salariedStability: 'Leadership equity/ESOPs; high switching leverage across metros & global remotes',
    freelanceRisk: 'Reputation-driven pipeline; dependency on 2–3 anchor retainers if not systematized',
    weeklyHours: '40–50 hrs/week (high decision leverage)',
    keyMilestone: 'Lead teams, sign off technical/compliance standards, or scale an independent studio',
  };
}

export function getCuratedMediaVault(sector: FlatSector): SectorMediaClip[] {
  const encodedQuery = encodeURIComponent(`${sector.name} career day in the life salary India honest review`);
  const encodedPodcast = encodeURIComponent(`${sector.name} practitioner interview podcast India`);

  return [
    {
      id: `${sector.name}-clip-1`,
      kind: 'video',
      title: `Day-in-the-Life & First-Job Reality: ${sector.name}`,
      creator: 'Practitioner Spotlight · Curated Lookup',
      duration: '14:20',
      tldr: `Honest breakdown of entry salaries, daily software/field tools, and rookie portfolio mistakes in ${sector.name}.`,
      timestamps: [
        { time: '01:15', topic: 'Reality vs College Hype' },
        { time: '05:40', topic: 'First-Year Pay & Skill Gate' },
        { time: '10:50', topic: 'What Hiring Leads Actually Check' },
      ],
      externalUrl: `https://www.youtube.com/results?search_query=${encodedQuery}`,
      isFreeSample: true,
    },
    {
      id: `${sector.name}-clip-2`,
      kind: 'podcast',
      title: `Inside ${sector.subcategory}: Salaried vs Independent Trade-Offs`,
      creator: 'Practitioner Audio Note · 3-Bullet TL;DR',
      duration: '38:10',
      tldr: `How mid-career practitioners transition from junior execution into specialist roles or boutique retainers.`,
      bullets: [
        `Don't rely solely on certificates—ship 1 documented case study solving a messy real bottleneck.`,
        `Build a 3-to-6 month cash buffer before taking freelance/project-fee work in ${sector.clusterName}.`,
        `Cross-check pay claims against local metro vs remote realities before locking coaching fees.`,
      ],
      externalUrl: `https://www.youtube.com/results?search_query=${encodedPodcast}`,
      isFreeSample: false,
    },
    {
      id: `${sector.name}-clip-3`,
      kind: 'article',
      title: `Beginner Roadmap & Syllabus Pitfalls in ${sector.name}`,
      creator: 'CompassMap Curated Reading Vault',
      duration: '6 min read',
      tldr: `Checklist of statutory rules, hardware/software bottlenecks, and portfolio anti-patterns to avoid in Months 1–3.`,
      bullets: [
        `Verify official syllabi/norms first instead of unverified social media salary screenshots.`,
        `Match your weekly hours against the ${sector.env} reality of this sector.`,
      ],
      externalUrl: `https://www.google.com/search?q=${encodeURIComponent(`${sector.name} career syllabus India official guide`)}`,
      isFreeSample: false,
    },
  ];
}

export function getSectorStarterChecklist(sector: FlatSector): ChecklistWeekItem[] {
  const override = DEEP_DIVE_OVERRIDES[sector.name];
  const row = getSectorComparisonRow(sector.name);

  return [
    {
      week: 'Week 01',
      phase: 'Foundations',
      task: `Map the 3 core role families in ${sector.name} and pick 1 target entry title.`,
    },
    {
      week: 'Week 02',
      phase: 'Foundations',
      task: `Audit 10 live Indian & remote job descriptions to list repeating skills & tools.`,
    },
    {
      week: 'Week 03',
      phase: 'Foundations',
      task: `Set up your primary workspace environment (${sector.env}) and foundational terminology notes.`,
    },
    {
      week: 'Week 04',
      phase: 'Foundations',
      task: `Check statutory/certification tracks (${override ? override.govtTrack.exams.split(',')[0] : `${sector.subcategory} baseline standards`}).`,
    },
    {
      week: 'Week 05',
      phase: 'Build & Practice',
      task: `Complete core hands-on drill #1 covering ${sector.subcategory} fundamentals.`,
    },
    {
      week: 'Week 06',
      phase: 'Build & Practice',
      task: `Deconstruct 2 real practitioner examples and document why key trade-offs worked.`,
    },
    {
      week: 'Week 07',
      phase: 'Build & Practice',
      task: `Draft the problem statement & scope for your flagship First Proof: ${row.firstProof}.`,
    },
    {
      week: 'Week 08',
      phase: 'Build & Practice',
      task: `Build v1 of your proof project and test against real-world constraints or error cases.`,
    },
    {
      week: 'Week 09',
      phase: 'Proof & Outreach',
      task: `Refine tolerances, clarity, and before/after metrics on your proof deliverable.`,
    },
    {
      week: 'Week 10',
      phase: 'Proof & Outreach',
      task: `Publish a clean 1-page case study (PDF / GitHub / Notion / portfolio deck) with honest learnings.`,
    },
    {
      week: 'Week 11',
      phase: 'Proof & Outreach',
      task: `Send 10 concise feedback requests with your proof link to working leads (never generic "hi").`,
    },
    {
      week: 'Week 12',
      phase: 'Proof & Outreach',
      task: `Run 2 mock interviews or technical critiques and apply to 15 targeted internships / junior roles.`,
    },
  ];
}

export function getSampleSectorFaqs(sector: FlatSector): SectorFaqPreview[] {
  const row = getSectorComparisonRow(sector.name);
  const override = DEEP_DIVE_OVERRIDES[sector.name];
  return [
    {
      q: `What is the realistic starting salary in ${sector.name} for freshers in India?`,
      a: `Most structured entry roles fall in the ${row.entryPay} band (${sector.env}). ${row.coreRisk}. Focus first on verified output rather than headline outlier packages.`,
    },
    {
      q: `Do I need heavy coding or national exams to enter ${sector.name}?`,
      a: `Coding / Quant depth is rated "${row.codingDepth}". ${
        override
          ? `Government/exam routes include ${override.govtTrack.exams}, while private hiring prioritizes ${override.privateTrack.proof}.`
          : `Private roles prioritize documented portfolio proof (${row.firstProof}), while govt/PSU routes depend on domain entrance exams.`
      }`,
    },
    {
      q: `What is the single best 60-day proof to build before applying?`,
      a: `Build and document: ${row.firstProof}. Hiring managers immediately separate hands-on problem solvers from passive certificate collectors.`,
    },
  ];
}
