// Product page, supplied by the tech team (App.tsx), written with Tailwind classes.
// Styles: src/styles/product.css. The site header and footer come from App.tsx,
// so this page's own top bar and footer were left out.
// Every demo button goes to the dashboard (siteConfig.dashboardUrl).

import React, { useMemo, useState } from 'react';
import { siteConfig } from '../siteConfig';

const DASHBOARD_URL = siteConfig.dashboardUrl;

type DecisionStatus = 'Approved' | 'Review' | 'Declined';
type PlatformTabKey = 'scoring' | 'documents' | 'governance';

interface BorrowerApplication {
  id: string;
  applicant: string;
  product: string;
  amount: string;
  score: number;
  dti: string;
  latencyMs: number;
  status: DecisionStatus;
  explanation: string;
  signals: string[];
}

interface PainCard {
  num: string;
  title: string;
  body: string;
  cardBg: string;
  badgeBg: string;
}

interface StepItem {
  step: string;
  title: string;
  body: string;
}

interface PlatformCapability {
  title: string;
  metric: string;
  body: string;
  cardBg: string;
}

interface SdkRow {
  name: string;
  role: string;
  target: string;
  status: string;
}

interface ComputeCard {
  tier: string;
  gain: string;
  title: string;
  body: string;
}

interface TeamLane {
  role: string;
  focus: string;
  outcome: string;
  featured?: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

const SAMPLE_DECISIONS: BorrowerApplication[] = [
  {
    id: 'APP-8841',
    applicant: 'Meridian Logistics Ltd.',
    product: 'Working Capital Line',
    amount: '$185,000',
    score: 792,
    dti: '24.8%',
    latencyMs: 38,
    status: 'Approved',
    explanation:
      'Consistent 18-month cash-flow velocity across open-banking feeds, low obligation volatility, and verified tax statements with zero anomaly flags.',
    signals: ['Open-Banking Verified', 'Nemotron Parse: 98.4%', 'NeMo Guardrails: Passed'],
  },
  {
    id: 'APP-8839',
    applicant: 'Northstar Retail Group',
    product: 'Equipment Term Loan',
    amount: '$92,000',
    score: 684,
    dti: '41.2%',
    latencyMs: 44,
    status: 'Review',
    explanation:
      'Seasonal Q3 revenue dip detected on bank statements with DTI approaching policy threshold. Routed with grounded NeMo Retriever policy citations.',
    signals: ['Policy Citation #CR-14', 'Manual Escalation', 'NeMo Evaluator: Pass'],
  },
  {
    id: 'APP-8834',
    applicant: 'Vanguard Supplies Co.',
    product: 'Revolving Credit Facility',
    amount: '$120,000',
    score: 541,
    dti: '58.9%',
    latencyMs: 31,
    status: 'Declined',
    explanation:
      'Elevated delinquency velocity on bureau records and unmatched invoice inflows. Adverse-action reasons generated via NIM and audited against policy rails.',
    signals: ['Adverse Action Drafted', 'cuVS Similarity: Flagged', 'Audit Logged'],
  },
];

const SECTION_01_CARDS: PainCard[] = [
  {
    num: '01',
    title: 'Fragmented Risk Signals',
    body: 'Application records, bank feeds, bureau data, and document uploads sit in disconnected silos.',
    cardBg: 'bg-white',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '02',
    title: 'Latency Bottlenecks',
    body: 'CPU-only pipelines cannot compute behavioral features or score loans within sub-50ms windows.',
    cardBg: 'bg-[#F8E2BC]',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '03',
    title: 'Static Policy Rules',
    body: 'Legacy scorecards miss shifting cash-flow patterns and lack continuous challenger model testing.',
    cardBg: 'bg-[#F8A36B]',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '04',
    title: 'Ungrounded AI Outputs',
    body: 'Generic LLM assistants risk unverified credit claims without policy grounding or guardrails.',
    cardBg: 'bg-white',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '05',
    title: 'Audit & Drift Blind Spots',
    body: 'Disconnected evaluation weakens fairness checks, PSI drift tracking, and regulatory defense.',
    cardBg: 'bg-[#9BE15D]',
    badgeBg: 'bg-white',
  },
];

const SECTION_02_STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Unify Borrower Context',
    body: 'Ingest bureau feeds, open-banking transactions, and documents into a normalized context graph and RAPIDS cuDF feature store.',
  },
  {
    step: '02',
    title: 'Score & Parse on GPUs',
    body: 'Run TensorRT scoring ensembles, Nemotron Parse extraction, and cuVS similarity search at low latency on Triton.',
  },
  {
    step: '03',
    title: 'Govern & Audit Decisions',
    body: 'Enforce NeMo Guardrails, policy retrieval, and NeMo Evaluator regression gates backed by immutable audit logs.',
  },
];

const SECTION_03_CAPABILITIES: PlatformCapability[] = [
  {
    title: 'Borrower-Context Graph & Feature Store',
    metric: '8-12x RAPIDS cuDF Speedup',
    body: 'Normalizes application, bureau, open-banking, and document streams into borrower-level state with consent/PII controls, vector indexing, and decision audit logs.',
    cardBg: 'bg-[#9BE15D]',
  },
  {
    title: 'Triton & TensorRT Model Serving',
    metric: '< 50 ms Decision Latency',
    body: 'Runs credit scoring, affordability, fraud detection, and document classification on AWS EKS with dynamic batching and 2-3x TensorRT latency gains.',
    cardBg: 'bg-white',
  },
  {
    title: 'Nemotron Parse & nv-ingest',
    metric: '85-92% STP Extraction',
    body: 'Extracts structured fields from bank statements, payslips, tax records, and KYC IDs while routing low-confidence items for manual review.',
    cardBg: 'bg-white',
  },
  {
    title: 'NeMo Retriever & Guardrails',
    metric: '< 120 ms Policy Retrieval',
    body: 'Grounds policy Q&A and adverse-action explanations in credit rules and regulatory guidance with refusal and escalation rails.',
    cardBg: 'bg-[#F8E2BC]',
  },
  {
    title: 'KAI Scheduler, Run:ai & DCGM',
    metric: '25-35% Higher GPU Util.',
    body: 'Balances real-time decisioning and nightly portfolio rescoring across H100, A100, and L4 nodes with continuous DCGM and NeMo Evaluator gates.',
    cardBg: 'bg-[#F8A36B]',
  },
];

const PLATFORM_TABS: Record<PlatformTabKey, { label: string; headline: string; copy: string; bullets: string[] }> = {
  scoring: {
    label: '01 · Scoring & Fraud',
    headline: 'Low-latency ensemble scoring and behavioral similarity on GPUs',
    copy: 'Triton Inference Server and TensorRT engines evaluate credit risk, affordability, and fraud signals in under 50 ms while RAPIDS cuDF and cuVS accelerate feature refresh and lookalike detection.',
    bullets: [
      '4-6x throughput over per-service Python inference at application peaks',
      '2-3x lower scoring latency on L4, A100, and H100 TensorRT targets',
      '8-12x faster feature generation versus CPU pandas baselines',
    ],
  },
  documents: {
    label: '02 · Document AI',
    headline: 'Structured parsing and grounded credit policy retrieval',
    copy: 'Nemotron Parse extracts income, obligation, and identity records from financial documents, while NeMo Retriever and nv-ingest ground underwriting responses in credit policy under 120 ms p95.',
    bullets: [
      '85-92% straight-through extraction accuracy on common document layouts',
      'Low-confidence routing with field-level provenance for underwriters',
      'Grounded citations over credit policy, product terms, and regulations',
    ],
  },
  governance: {
    label: '03 · Model Governance',
    headline: 'Continuous fairness, stability, and guardrail verification',
    copy: 'NeMo Guardrails, NeMo Evaluator, KAI Scheduler, Run:ai, and DCGM enforce policy boundaries, regression gates (AUC/KS, calibration, fairness, PSI), and GPU quota isolation.',
    bullets: [
      'Automated regression checks before promoting challenger models or prompts',
      'Immutable audit logs for adverse-action explanations and rail decisions',
      'Priority scheduling between real-time scoring and nightly batch rescoring',
    ],
  },
};

const SDK_ROWS: SdkRow[] = [
  {
    name: 'Triton Inference Server',
    role: 'Unified serving for scoring, affordability, fraud & doc models',
    target: '4-6x throughput',
    status: 'Validated',
  },
  {
    name: 'TensorRT',
    role: 'Low-latency inference engine builds for L4, A100 & H100',
    target: '2-3x latency gain',
    status: 'Validated',
  },
  {
    name: 'NIM Microservices & Operator',
    role: 'Governed LLM, embedding & reranking lifecycle on EKS',
    target: 'Policy-routed APIs',
    status: 'Planned Q3',
  },
  {
    name: 'Nemotron Parse + nv-ingest',
    role: 'Statement, payslip, tax & ID extraction + policy ingestion',
    target: '85-92% STP',
    status: 'Planned Q3-Q4',
  },
  {
    name: 'NeMo Retriever, Guardrails & Evaluator',
    role: 'Grounded policy Q&A, rail enforcement & fairness/PSI gates',
    target: '<120 ms p95 retrieval',
    status: 'Planned Q3-Q4',
  },
  {
    name: 'RAPIDS (cuDF, cuML, cuVS) + KAI/Run:ai/DCGM',
    role: 'GPU feature ETL, clustering, similarity & EKS scheduling/telemetry',
    target: '8-12x cuDF speedup',
    status: 'cuDF Pilot / Q3-Q4',
  },
];

const COMPUTE_CARDS: ComputeCard[] = [
  {
    tier: 'AWS P5 · H100',
    gain: '3.5-4x Training Speedup',
    title: 'Model Training & Peak Windows',
    body: 'Justified for model training, large embedding refreshes, and peak scoring bursts with 2-3x TensorRT inference latency improvements.',
  },
  {
    tier: 'AWS P4d · A100',
    gain: '8-12x RAPIDS Speedup',
    title: 'Steady-State & Nightly Rescoring',
    body: 'Justified for steady-state retraining, RAPIDS cuDF transaction feature pipelines, cuML clustering, and cuVS similarity search.',
  },
  {
    tier: 'AWS G5 · L4',
    gain: '4-6x Triton Throughput',
    title: 'Real-Time Decisioning Tier',
    body: 'Cost-efficient serving tier for decision-latency endpoints, Triton dynamic batching, NIM microservices, and NeMo Guardrails.',
  },
];

const TEAM_LANES: TeamLane[] = [
  {
    role: 'CREDIT RISK & MODELING',
    focus: 'Scorecards, Affordability & Challengers',
    outcome: 'Evaluates AUC/KS, calibration, PSI drift, and fairness metrics continuously via NeMo Evaluator.',
  },
  {
    role: 'UNDERWRITING & OPERATIONS',
    focus: 'Document Review & Policy Citations',
    outcome: 'Reviews low-confidence Nemotron Parse items with field provenance and grounded policy answers.',
  },
  {
    role: 'ML & PLATFORM ENGINEERING',
    focus: 'Triton, TensorRT, NIM & EKS',
    outcome: 'Automates TensorRT engine builds, dynamic batching, KAI/Run:ai quotas, and DCGM observability.',
  },
  {
    role: 'COMPLIANCE & AUDIT',
    focus: 'Explainability & Regulatory Defense',
    outcome: 'Verifies NeMo Guardrails policy boundaries, adverse-action rationales, and immutable audit trails.',
    featured: true,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Why does Lendric use GPU acceleration instead of CPU-only scoring pipelines?',
    answer:
      'High-volume transaction feature engineering, scoring ensembles, document parsing, vector similarity search, and continuous fairness/stability evaluation cannot meet sub-50ms decision turnaround or nightly rescoring windows at acceptable cost on CPU-only infrastructure.',
  },
  {
    question: 'What is Lendric’s current NVIDIA integration status?',
    answer:
      'Lendric uses NGC-hosted containers and Triton Inference Server in validation environments, builds TensorRT engines for scoring models, and runs RAPIDS cuDF in transaction feature-engineering pilots, with NIM, Nemotron Parse, NeMo stack, KAI/Run:ai, and DCGM slated across Q3-Q4 under NVIDIA AI Enterprise.',
  },
  {
    question: 'How does Lendric prevent ungrounded AI explanations in credit decisions?',
    answer:
      'Underwriting assistance and adverse-action drafting route through NIM microservices backed by NeMo Retriever over credit policy and regulatory corpora, enforced by NeMo Guardrails and logged for audit.',
  },
  {
    question: 'Is edge hardware part of Lendric’s architecture?',
    answer:
      'No. Lendric targets cloud decisioning and portfolio workloads on AWS EKS using P5 (H100), P4d (A100), and G5 (L4) instances.',
  },
];

const StatusBadge: React.FC<{ status: DecisionStatus }> = ({ status }) => {
  const styles: Record<DecisionStatus, string> = {
    Approved: 'bg-[#9BE15D] text-[#23120B] border-[#23120B]',
    Review: 'bg-[#F8E2BC] text-[#23120B] border-[#23120B]',
    Declined: 'bg-[#F8A36B] text-[#23120B] border-[#23120B]',
  };

  return <span className={`px-2.5 py-1 text-xs font-mono font-bold rounded border ${styles[status]}`}>{status}</span>;
};

export default function Product() {
  const [activeAppId, setActiveAppId] = useState<string>(SAMPLE_DECISIONS[0].id);
  const [selectedStatus, setSelectedStatus] = useState<'All' | DecisionStatus>('All');
  const [activeTab, setActiveTab] = useState<PlatformTabKey>('scoring');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [roadmapQuarter, setRoadmapQuarter] = useState<'Q3' | 'Q4'>('Q3');

  const filteredDecisions = useMemo(() => {
    if (selectedStatus === 'All') return SAMPLE_DECISIONS;
    return SAMPLE_DECISIONS.filter((item) => item.status === selectedStatus);
  }, [selectedStatus]);

  const activeApplication = useMemo(() => {
    return filteredDecisions.find((item) => item.id === activeAppId) ?? filteredDecisions[0] ?? SAMPLE_DECISIONS[0];
  }, [filteredDecisions, activeAppId]);

  const currentTab = PLATFORM_TABS[activeTab];

  return (
    <div id="product-top" className="product-page bg-[#FAF2E1] text-[#23120B] font-sans flex flex-col">
      {/* HERO BAND */}
      <section className="tavrions-stripes-cream pt-14 pb-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="inline-block bg-[#9BE15D] border-2 border-[#23120B] rounded px-3.5 py-1 text-xs font-extrabold shadow-[2px_2px_0px_#23120B] mb-5">
                Credit Risk &amp; Lending Intelligence
              </div>

              <h1 className="text-5xl sm:text-[56px] font-black tracking-tight leading-[1.05] text-[#23120B]">
                One Clear Picture of <span className="text-[#E31836]">Your Credit Risk.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#4A362C] leading-relaxed">
                Lendric unifies bureau records, open-banking feeds, documents, and credit policy into a GPU-accelerated
                platform for explainable underwriting and auditability.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={DASHBOARD_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="tavrions-btn bg-[#E31836] text-white px-5 py-2.5 rounded text-sm font-bold"
                >
                  Open Demo →
                </a>
                <a href="#sec-04" className="tavrions-btn bg-white text-[#23120B] px-5 py-2.5 rounded text-sm font-bold">
                  GPU Topology
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="hidden sm:block absolute -top-4 bottom-0 left-1/2 -translate-x-1/2 w-32 bg-[#E31836] border-x-2 border-[#23120B]" />
              <div className="relative z-10 bg-white border-2 border-[#23120B] rounded-lg p-5 shadow-[5px_5px_0px_#23120B]">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#23120B]/20">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-[#E31836]">TRITON DECISION CONSOLE</span>
                    <h2 className="text-base font-extrabold text-[#23120B]">Borrower Risk &amp; Policy Queue</h2>
                  </div>
                  <span className="font-mono text-xs font-bold bg-[#9BE15D] border border-[#23120B] px-2.5 py-1 rounded">
                    p95: 41ms
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {(['All', 'Approved', 'Review', 'Declined'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      aria-pressed={selectedStatus === status}
                      onClick={() => setSelectedStatus(status)}
                      className={`px-3 py-1 text-xs font-bold rounded border border-[#23120B] ${
                        selectedStatus === status ? 'bg-[#23120B] text-white' : 'bg-[#FAF2E1] text-[#23120B]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {filteredDecisions.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      aria-pressed={activeAppId === app.id}
                      onClick={() => setActiveAppId(app.id)}
                      className={`w-full px-4 py-2.5 text-left rounded border border-[#23120B] flex items-center justify-between gap-3 ${
                        activeAppId === app.id ? 'bg-[#F8E2BC]' : 'bg-white hover:bg-[#FAF2E1]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#6C574B]">{app.id}</span>
                          <span className="font-bold text-sm text-[#23120B]">{app.applicant}</span>
                        </div>
                        <p className="text-xs text-[#5B473C] mt-0.5">
                          {app.product} · {app.amount} · Score {app.score}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <StatusBadge status={app.status} />
                        <span className="font-mono text-xs font-bold text-[#5B473C]">{app.latencyMs}ms</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-3 p-4 bg-[#FAF2E1] rounded border border-[#23120B]" aria-live="polite">
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span>Rationale - {activeApplication.id}</span>
                    <span className="font-mono text-[#C0142F]">DTI {activeApplication.dti}</span>
                  </div>
                  <p className="text-xs text-[#3B2A21] leading-relaxed">{activeApplication.explanation}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {activeApplication.signals.map((sig) => (
                      <span key={sig} className="px-2 py-0.5 text-[10px] font-mono font-bold bg-white border border-[#23120B] rounded">
                        {sig}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DARK STRUCTURAL BAR + STICKY SUB-NAV (sits under the site header) */}
      <div className="bg-[#23120B] h-4 w-full" />
      <div className="sticky top-[var(--header-h)] z-30 bg-[#FAF2E1] border-b-2 border-[#23120B]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-3 flex items-center justify-between gap-4">
          <a href="#product-top" className="flex items-center gap-2 font-black text-lg tracking-tight">
            <span className="bg-[#E31836] text-white border border-[#23120B] w-7 h-7 rounded flex items-center justify-center text-sm">
              L
            </span>
            <span>Lendric</span>
          </a>

          <nav aria-label="Page sections" className="hidden lg:flex items-center gap-2 text-sm font-bold">
            <a href="#sec-01" className="bg-[#9BE15D] border border-[#23120B] px-3 py-1 rounded shadow-[1px_1px_0px_#23120B]">
              01 Gap
            </a>
            <a href="#sec-02" className="px-2.5 py-1 hover:underline">
              02 Workflow
            </a>
            <a href="#sec-03" className="px-2.5 py-1 hover:underline">
              03 Platform
            </a>
            <a href="#sec-04" className="px-2.5 py-1 hover:underline">
              04 Compute
            </a>
            <a href="#sec-05" className="px-2.5 py-1 hover:underline">
              05 SDKs
            </a>
            <a href="#sec-06" className="px-2.5 py-1 hover:underline">
              06 Modules
            </a>
            <a href="#sec-07" className="px-2.5 py-1 hover:underline">
              07 Roadmap
            </a>
            <a href="#sec-08" className="px-2.5 py-1 hover:underline">
              08 Teams
            </a>
            <a href="#sec-10" className="px-2.5 py-1 hover:underline">
              10 FAQ
            </a>
          </nav>

          <a
            href={DASHBOARD_URL}
            target="_blank"
            rel="noreferrer"
            className="tavrions-btn bg-[#E31836] text-white px-4 py-1.5 rounded text-sm font-bold"
          >
            demo.lendric.net
          </a>
        </div>
      </div>

      <div className="flex-grow">
        {/* 01 - Warm Cream + 5 Colored Cards */}
        <section id="sec-01" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">01</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">THE UNDERWRITING PROBLEM</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Credit records are everywhere. Clarity is nowhere.
                </h2>
                <p className="text-sm text-[#5B473C] mt-2 max-w-2xl">
                  Static scorecards and CPU-only pipelines cannot process behavioral signals or challenger models at
                  decision latency.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SECTION_01_CARDS.map((card) => (
                <div key={card.num} className={`tavrions-box ${card.cardBg} rounded-lg p-5 flex flex-col justify-between`}>
                  <div>
                    <div
                      className={`w-8 h-8 ${card.badgeBg} border border-[#23120B] rounded flex items-center justify-center font-mono text-xs font-extrabold mb-3.5 shadow-[2px_2px_0px_#23120B]`}
                    >
                      {card.num}
                    </div>
                    <h3 className="font-extrabold text-sm text-[#23120B] leading-snug">{card.title}</h3>
                    <p className="mt-2 text-xs text-[#3B2A21] leading-relaxed">{card.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 - Striped Cream + 3 Numbered Step Cards */}
        <section id="sec-02" className="tavrions-stripes-cream py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">02</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">HOW LENDRIC WORKS</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">Three steps to a clear decision</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
              {SECTION_02_STEPS.map((item) => (
                <div key={item.step} className="relative tavrions-box bg-white rounded-lg p-5 pt-7">
                  <span className="absolute -top-3 left-4 bg-[#23120B] text-white font-mono text-xs font-bold px-2.5 py-1 rounded">
                    {item.step}
                  </span>
                  <div
                    aria-hidden="true"
                    className="w-8 h-8 bg-[#9BE15D] border border-[#23120B] rounded flex items-center justify-center font-mono text-sm font-extrabold mb-3.5 shadow-[2px_2px_0px_#23120B]"
                  >
                    ✓
                  </div>
                  <h3 className="font-extrabold text-base text-[#23120B]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4A362C] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 - Warm Cream + Bento Capabilities Grid */}
        <section id="sec-03" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">03</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">PLATFORM ARCHITECTURE</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Everything your credit team needs in one place
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {SECTION_03_CAPABILITIES.slice(0, 2).map((cap) => (
                <div key={cap.title} className={`tavrions-box ${cap.cardBg} rounded-lg p-5`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 bg-[#9BE15D] border border-[#23120B] rounded flex items-center justify-center font-mono text-sm font-bold"
                    >
                      ■
                    </span>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#FAF2E1] border border-[#23120B]">
                      {cap.metric}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-[#23120B]">{cap.title}</h3>
                  <p className="mt-1.5 text-sm text-[#3B2A21] leading-relaxed">{cap.body}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
              {SECTION_03_CAPABILITIES.slice(2).map((cap) => (
                <div key={cap.title} className={`tavrions-box ${cap.cardBg} rounded-lg p-5`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 bg-white border border-[#23120B] rounded flex items-center justify-center font-mono text-sm font-bold"
                    >
                      ◆
                    </span>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-white border border-[#23120B]">
                      {cap.metric}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-[#23120B]">{cap.title}</h3>
                  <p className="mt-1.5 text-sm text-[#2E1E16] leading-relaxed">{cap.body}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#23120B] text-[#FAF2E1] rounded-lg px-5 py-4 border-2 border-[#23120B] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
              <span className="font-mono font-bold text-[#9BE15D]">VALIDATION STATUS · NGC + TRITON + TENSORRT + RAPIDS cuDF</span>
              <span className="text-white/80">
                Production rollout planned for NIM, Nemotron Parse, NeMo stack, KAI/Run:ai &amp; DCGM
              </span>
            </div>
          </div>
        </section>

        {/* 04 - Striped Peach Band + Telemetry & Compute Summary */}
        <section id="sec-04" className="tavrions-stripes-peach py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl font-black text-[#23120B] leading-none">04</span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#23120B]">
                    COMPUTE &amp; HARDWARE JUSTIFICATION
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                    Powered by AWS EKS GPUs and NVIDIA AI Enterprise
                  </h2>
                  <p className="mt-3 text-sm text-[#2E1E16] leading-relaxed">
                    AWS P5 (H100), P4d (A100), and G5 (L4) tiers are validated for training, RAPIDS feature generation,
                    nightly portfolio rescoring, and low-latency decisioning. No edge deployment is planned.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border-2 border-[#23120B] rounded-lg p-5 shadow-[5px_5px_0px_#23120B]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {COMPUTE_CARDS.map((c) => (
                    <div key={c.tier} className="bg-[#FAF2E1] border border-[#23120B] rounded-lg p-4">
                      <span className="font-mono text-xs font-extrabold text-[#C0142F] block">{c.tier}</span>
                      <span className="font-mono text-xs font-bold text-[#23120B] block mt-1">{c.gain}</span>
                      <h3 className="font-extrabold text-sm text-[#23120B] mt-2.5">{c.title}</h3>
                      <p className="mt-1.5 text-xs text-[#4A362C] leading-relaxed">{c.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 - Warm Cream + NVIDIA SDK Integration Matrix */}
        <section id="sec-05" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">05</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">NVIDIA SDK INTEGRATION MATRIX</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Follow every decision, from score to audit trail
                </h2>
              </div>
            </div>

            <div className="bg-white border-2 border-[#23120B] rounded-lg p-5 shadow-[4px_4px_0px_#23120B] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#23120B] font-mono text-xs uppercase text-[#6C574B]">
                    <th className="py-2.5 pr-5">NVIDIA Component</th>
                    <th className="py-2.5 pr-5">Lendric Role</th>
                    <th className="py-2.5 pr-5">Target Benchmark</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#23120B]/15 text-sm">
                  {SDK_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 pr-5 font-extrabold text-[#23120B]">{row.name}</td>
                      <td className="py-3 pr-5 text-[#3B2A21]">{row.role}</td>
                      <td className="py-3 pr-5 font-mono text-xs font-bold text-[#E31836]">{row.target}</td>
                      <td className="py-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#FAF2E1] border border-[#23120B]">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 06 - Striped Cream + Interactive Pillar Switcher */}
        <section id="sec-06" className="tavrions-stripes-cream py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-8">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">06</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">CORE WORKFLOW PILLARS</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">One platform, three decision workflows</h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-5">
              {(Object.keys(PLATFORM_TABS) as PlatformTabKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeTab === key}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 rounded text-sm font-bold border-2 border-[#23120B] ${
                    activeTab === key ? 'bg-[#23120B] text-white shadow-[2px_2px_0px_#E31836]' : 'bg-white text-[#23120B]'
                  }`}
                >
                  {PLATFORM_TABS[key].label}
                </button>
              ))}
            </div>

            <div className="bg-white border-2 border-[#23120B] rounded-lg p-6 shadow-[4px_4px_0px_#23120B] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <h3 className="text-lg font-extrabold text-[#23120B]">{currentTab.headline}</h3>
                <p className="mt-2 text-sm text-[#4A362C] leading-relaxed">{currentTab.copy}</p>
                <ul className="mt-4 space-y-2">
                  {currentTab.bullets.map((b) => (
                    <li key={b} className="text-sm font-medium text-[#23120B] flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 bg-[#9BE15D] border border-[#23120B] rounded-sm shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-5 bg-[#FAF2E1] border border-[#23120B] rounded-lg p-5">
                <div className="font-mono text-xs font-bold text-[#6C574B] uppercase">Active Stack Telemetry</div>
                <div className="mt-3 space-y-2.5 text-sm font-mono">
                  <div className="flex justify-between bg-white px-3 py-2 rounded border border-[#23120B]">
                    <span>Decision SLA</span>
                    <span className="font-bold">&lt; 50 ms</span>
                  </div>
                  <div className="flex justify-between bg-white px-3 py-2 rounded border border-[#23120B]">
                    <span>Policy Retrieval</span>
                    <span className="font-bold">&lt; 120 ms p95</span>
                  </div>
                  <div className="flex justify-between bg-white px-3 py-2 rounded border border-[#23120B]">
                    <span>Audit Trail</span>
                    <span className="font-bold text-[#E31836]">100% Grounded</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 - Dark Espresso Band + Q3-Q4 Roadmap */}
        <section id="sec-07" className="bg-[#23120B] text-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl font-black text-[#F8A36B] leading-none">07</span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#9BE15D]">ADVANCED TECHNOLOGY ROADMAP</p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Q3-Q4 execution milestones</h2>
                </div>
              </div>

              <div className="flex gap-2.5">
                {(['Q3', 'Q4'] as const).map((q) => (
                  <button
                    key={q}
                    type="button"
                    aria-pressed={roadmapQuarter === q}
                    onClick={() => setRoadmapQuarter(q)}
                    className={`px-4 py-1.5 rounded text-sm font-mono font-bold border ${
                      roadmapQuarter === q ? 'bg-[#9BE15D] text-[#23120B] border-[#9BE15D]' : 'bg-white/10 text-white border-white/25'
                    }`}
                  >
                    {q} Roadmap
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(roadmapQuarter === 'Q3'
                ? [
                    'Containerize Triton serving profiles for scoring, affordability, fraud, and document models.',
                    'Establish TensorRT engine CI pipelines for L4, A100, and H100 targets.',
                    'Migrate transaction feature engineering to RAPIDS cuDF and similarity search to cuVS.',
                    'Stand up NIM microservices, NIM Operator, NeMo Guardrails, and NeMo Evaluator suites.',
                  ]
                : [
                    'Deploy Nemotron Parse pipelines for bank statements, payslips, tax, and KYC extraction.',
                    'Deploy NeMo Retriever and nv-ingest for grounded policy and regulatory Q&A.',
                    'Introduce KAI Scheduler and Run:ai priority classes for real-time and batch jobs.',
                    'Complete L4/A100/H100 cost-per-decision benchmarking and NVIDIA AI Enterprise governance.',
                  ]
              ).map((milestone, idx) => (
                <div key={milestone} className="bg-white/5 border border-white/20 rounded-lg p-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#9BE15D] text-[#23120B] shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-white/90 leading-relaxed">{milestone}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 - Warm Cream + Role Cards (4th Card Dark Highlight) */}
        <section id="sec-08" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">08</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">STAKEHOLDER ALIGNMENT</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Built for the teams that govern credit risk
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TEAM_LANES.map((lane) => (
                <div
                  key={lane.role}
                  className={`tavrions-box rounded-lg p-5 flex flex-col justify-between ${
                    lane.featured ? 'bg-[#23120B] text-white' : 'bg-white text-[#23120B]'
                  }`}
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 bg-[#9BE15D] text-[#23120B] border border-[#23120B] rounded flex items-center justify-center font-mono text-sm font-extrabold mb-3.5"
                    >
                      ★
                    </span>
                    <p className={`font-mono text-xs font-bold uppercase ${lane.featured ? 'text-[#9BE15D]' : 'text-[#E31836]'}`}>
                      {lane.role}
                    </p>
                    <h3 className="font-extrabold text-base mt-1.5">{lane.focus}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${lane.featured ? 'text-white/80' : 'text-[#4A362C]'}`}>
                      {lane.outcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09 - Lime Green Callout Strip */}
        <section id="sec-09" className="bg-[#9BE15D] py-12 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#23120B]">
                09 · ENVIRONMENT &amp; INCEPTION CREDITS
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#23120B] mt-1">
                Designed for low-latency underwriting and AWS GPU validation
              </h2>
              <p className="text-sm text-[#23120B]/85 mt-1">
                Production domain: lendric.net · Demo environment: https://demo.lendric.net
              </p>
            </div>
            <a
              href={DASHBOARD_URL}
              target="_blank"
              rel="noreferrer"
              className="tavrions-btn bg-white text-[#23120B] px-5 py-2.5 rounded text-sm font-extrabold shrink-0"
            >
              Launch Demo →
            </a>
          </div>
        </section>

        {/* 10 - Graph Grid + FAQ Accordion */}
        <section id="sec-10" className="tavrions-grid py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-9">
              <span className="text-4xl sm:text-5xl font-black text-[#E31836] leading-none">10</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#6C574B]">TECHNICAL FAQ</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Straight answers on architecture &amp; GPU scope
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `product-faq-${idx}`;
                return (
                  <div
                    key={item.question}
                    className="bg-white border-2 border-[#23120B] rounded-lg shadow-[3px_3px_0px_#23120B] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 text-sm font-extrabold text-[#23120B]"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-[#9BE15D] border border-[#23120B] inline-flex items-center justify-center text-xs shrink-0"
                        >
                          +
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <span aria-hidden="true" className="font-mono text-sm shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {(
                      <div
                        id={panelId}
                        hidden={!isOpen}
                        className="px-5 pb-4 pt-1.5 text-sm text-[#4A362C] leading-relaxed border-t border-[#23120B]/15"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
