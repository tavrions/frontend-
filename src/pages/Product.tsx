// Product page, supplied by the tech team (App (4).tsx), written with Tailwind classes.
// Styles: src/styles/product.css. The site header and footer come from App.tsx,
// so this page's own top bar, section bar and footer were left out.
// The platform buttons go to the dashboard (siteConfig.dashboardUrl).
//
// Colour note: the design's green #76B900 is too light for text on cream or white
// (WCAG AA). It is kept for fills and bars; green text uses the darker #4D7A00, and
// green buttons use dark ink text.

import React, { useMemo, useState } from 'react';
import { siteConfig } from '../siteConfig';

const DASHBOARD_URL = siteConfig.dashboardUrl;

type RecommendationStatus = 'Optimized' | 'Investigate' | 'Over-Provisioned';
type PlatformTabKey = 'telemetry' | 'gpu' | 'governance';

interface FleetWorkload {
  id: string;
  workload: string;
  resource: string;
  gpuType: string;
  utilization: string;
  monthlyCost: string;
  latencyMs: number;
  status: RecommendationStatus;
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

const SAMPLE_WORKLOADS: FleetWorkload[] = [
  {
    id: 'WKL-8841',
    workload: 'payments-api-prod',
    resource: 'P5 / H100 · us-east-1',
    gpuType: 'H100',
    utilization: '78%',
    monthlyCost: '$18,400',
    latencyMs: 38,
    status: 'Optimized',
    explanation:
      'Sustained 78% GPU utilization with stable memory and zero throttle events. DCGM health signals correlate with steady request throughput; current right-sizing is evidence-based and within target.',
    signals: ['DCGM: Healthy', 'Triton: 4.6x', 'KAI: Priority-1'],
  },
  {
    id: 'WKL-8839',
    workload: 'forecast-batch-nightly',
    resource: 'P4d / A100 · us-west-2',
    gpuType: 'A100',
    utilization: '41%',
    monthlyCost: '$12,200',
    latencyMs: 44,
    status: 'Investigate',
    explanation:
      'Idle GPU windows detected between nightly forecasting batches with RAPIDS cuDF feature generation spiking memory. Correlated topology graph shows contention with interactive query traffic; rightsizing recommendation pending.',
    signals: ['DCGM: Idle Gaps', 'cuDF: Mem Spike', 'cuGraph: Contention'],
  },
  {
    id: 'WKL-8834',
    workload: 'edge-jetson-orin-sites',
    resource: 'Jetson Orin · Industrial Edge',
    gpuType: 'Jetson',
    utilization: '22%',
    monthlyCost: '$3,100',
    latencyMs: 31,
    status: 'Over-Provisioned',
    explanation:
      'Edge telemetry agents report persistent low GPU utilization across industrial sites. Evidence-linked rightsizing recommendation: consolidate to fewer IGX nodes with chargeback attribution per tenant.',
    signals: ['Rightsize Drafted', 'Chargeback: Flagged', 'Audit Logged'],
  },
];

const SECTION_01_CARDS: PainCard[] = [
  {
    num: '01',
    title: 'Fragmented Monitoring',
    body: 'Host metrics, cloud dashboards, log aggregators, and cost tools sit in disconnected silos.',
    cardBg: 'bg-white',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '02',
    title: 'Alert Storms',
    body: 'Static thresholds generate noise under normal variance; root-cause isolation is manual and slow.',
    cardBg: 'bg-[#F8E2BC]',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '03',
    title: 'Chronic Over-Provisioning',
    body: 'Cost attribution lags spend by days, so teams default to over-provisioning without chargeback clarity.',
    cardBg: 'bg-[#F8A36B]',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '04',
    title: 'GPU Blind Spots',
    body: 'GPU telemetry is treated as just another metric - idle, contended, or degraded fleets lack first-class optimization.',
    cardBg: 'bg-white',
    badgeBg: 'bg-[#9BE15D]',
  },
  {
    num: '05',
    title: 'Disconnected Remediation',
    body: 'Batch-only analytics cannot connect anomaly detection to a concrete, evidence-linked remediation recommendation.',
    cardBg: 'bg-[#9BE15D]',
    badgeBg: 'bg-white',
  },
];

const SECTION_02_STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Unify Fleet Telemetry',
    body: 'Ingest metrics, logs, traces, Kubernetes events, cloud billing, and DCGM GPU telemetry into a normalized service-and-resource topology graph.',
  },
  {
    step: '02',
    title: 'Detect & Correlate on GPUs',
    body: 'Run multivariate anomaly detection, root-cause correlation, capacity forecasting, and GPU optimization with RAPIDS, Triton, and TensorRT at alerting latency.',
  },
  {
    step: '03',
    title: 'Recommend & Govern',
    body: 'Deliver prioritized, evidence-linked recommendations through dashboards, alerting, and API - grounded by NIM, NeMo Retriever, Guardrails, and Evaluator.',
  },
];

const SECTION_03_CAPABILITIES: PlatformCapability[] = [
  {
    title: 'Service & Resource Topology Graph',
    metric: '8-12x RAPIDS cuDF Speedup',
    body: 'Normalizes metrics, logs, traces, K8s events, billing, and GPU telemetry into tenant-isolated topology with vector indexing and audit logging.',
    cardBg: 'bg-[#9BE15D]',
  },
  {
    title: 'Triton & TensorRT Model Serving',
    metric: '4-6x Serving Throughput',
    body: 'Serves anomaly detection, forecasting, and assistant models on EKS with dynamic batching, model ensembles, and 2-3x TensorRT latency gains.',
    cardBg: 'bg-white',
  },
  {
    title: 'DCGM GPU Telemetry & Optimization',
    metric: '25-35% Higher GPU Util.',
    body: 'Collects utilization, memory, temperature, ECC, throttle, and XID metrics across A100, H100, L4, and Jetson/IGX fleets for rightsizing and chargeback.',
    cardBg: 'bg-white',
  },
  {
    title: 'NeMo Retriever & Guardrails',
    metric: '< 120 ms p95 Retrieval',
    body: 'Grounds investigation assistance in runbooks, architecture docs, and incident history with refusal and escalation rails for destructive actions.',
    cardBg: 'bg-[#F8E2BC]',
  },
  {
    title: 'KAI Scheduler, Run:ai & NGC',
    metric: '3.5-4x Training Speedup',
    body: 'Balances streaming analytics, batch forecasting, and interactive queries across H100, A100, and L4 with quota, preemption, and pinned NGC provenance.',
    cardBg: 'bg-[#F8A36B]',
  },
];

const PLATFORM_TABS: Record<PlatformTabKey, { label: string; headline: string; copy: string; bullets: string[] }> = {
  telemetry: {
    label: '01 · Telemetry & Detection',
    headline: 'High-cardinality ingestion and multivariate anomaly detection on GPUs',
    copy: 'OpenTelemetry, Prometheus, cloud APIs, and DCGM feed a TimescaleDB and topology-graph data plane. RAPIDS cuDF and cuML run feature engineering and anomaly scoring across millions of series within alerting latency windows.',
    bullets: [
      '8-12x faster feature engineering versus CPU pandas baselines',
      'Multivariate detection across millions of series at fleet scale',
      'Near-real-time root-cause correlation via cuGraph topology traversal',
    ],
  },
  gpu: {
    label: '02 · GPU Optimization',
    headline: 'First-class GPU telemetry, rightsizing, and chargeback',
    copy: 'DCGM exporters across cloud and edge fleets collect utilization, memory, temperature, ECC, throttle, and XID metrics. KAI Scheduler and Run:ai enforce priority classes and fair-share quotas with chargeback reporting.',
    bullets: [
      'Full visibility into GPU idle, contention, and degradation',
      'Evidence-based GPU rightsizing across A100, H100, L4, and Jetson/IGX',
      '25-35% higher effective GPU utilization across shared clusters',
    ],
  },
  governance: {
    label: '03 · AI Governance',
    headline: 'Grounded investigation assistance with continuous evaluation',
    copy: 'NIM microservices and NIM Operator serve governed LLM and embedding endpoints. NeMo Retriever, Guardrails, and Evaluator enforce grounding, refusal rails, and regression gates on every model or prompt change.',
    bullets: [
      'p95 retrieval latency below 120 ms over operational corpora',
      'Refusal and escalation rails for destructive actions and production changes',
      'Quantifiable quality gates before rollout via NeMo Evaluator',
    ],
  },
};

const SDK_ROWS: SdkRow[] = [
  {
    name: 'DCGM',
    role: 'First-class GPU telemetry across A100, H100, L4 & Jetson/IGX',
    target: 'Full fleet visibility',
    status: 'Planned Q3',
  },
  {
    name: 'Triton Inference Server',
    role: 'Unified serving for anomaly, forecasting & assistant models',
    target: '4-6x throughput',
    status: 'Validated',
  },
  {
    name: 'TensorRT',
    role: 'Low-latency engine builds for L4, A100 & H100 targets',
    target: '2-3x latency gain',
    status: 'Validated',
  },
  {
    name: 'RAPIDS (cuDF, cuML, cuGraph)',
    role: 'Telemetry feature ETL, anomaly scoring & topology correlation',
    target: '8-12x cuDF speedup',
    status: 'cuDF Pilot',
  },
  {
    name: 'NIM Microservices & Operator',
    role: 'Governed LLM & embedding lifecycle on EKS with autoscaling',
    target: 'Policy-routed APIs',
    status: 'Planned Q3',
  },
  {
    name: 'NeMo Retriever, Guardrails & Evaluator',
    role: 'Grounded runbook Q&A, rail enforcement & regression gates',
    target: '<120 ms p95 retrieval',
    status: 'Planned Q3-Q4',
  },
  {
    name: 'KAI Scheduler + Run:ai',
    role: 'GPU-aware priority classes, fair-share quotas & chargeback',
    target: '25-35% higher util.',
    status: 'Planned Q4',
  },
  {
    name: 'NGC',
    role: 'Authenticated, versioned container sourcing with provenance',
    target: 'Reproducible envs',
    status: 'In Use',
  },
];

const COMPUTE_CARDS: ComputeCard[] = [
  {
    tier: 'AWS P5 · H100',
    gain: '3.5-4x Training Speedup',
    title: 'Training & Peak Incident Windows',
    body: 'Reserved for large-scale model training and peak incident-window analytics, targeting 3.5-4x speedup versus 8x A100 baselines.',
  },
  {
    tier: 'AWS P4d · A100',
    gain: '8-12x RAPIDS Speedup',
    title: 'Batch Forecasting & Retraining',
    body: 'Justified for batch forecasting, model retraining, and RAPIDS feature generation at fleet scale, with cuDF targeting 8-12x over CPU pandas.',
  },
  {
    tier: 'AWS G6/G5 · L4/A10G',
    gain: '4-6x Triton Throughput',
    title: 'Streaming Detection & Interactive Queries',
    body: 'Cost-efficient tier for streaming anomaly detection and interactive query serving with TensorRT and Triton at low cost per monitored resource.',
  },
];

const TEAM_LANES: TeamLane[] = [
  {
    role: 'SRE & PLATFORM ENGINEERING',
    focus: 'Fleet Topology & Alerting',
    outcome: 'Uses topology-graph correlation and evidence-linked alerting to cut alert noise and speed root-cause isolation.',
  },
  {
    role: 'GPU & ML INFRASTRUCTURE',
    focus: 'DCGM, KAI, Run:ai & Chargeback',
    outcome: 'Optimizes GPU utilization, rightsizing, quota isolation, and chargeback across shared H100, A100, and L4 clusters.',
  },
  {
    role: 'FINANCE & CAPACITY',
    focus: 'Cost Attribution & Forecasting',
    outcome: 'Relies on capacity forecasting and cost-per-monitored-resource reporting to eliminate chronic over-provisioning.',
  },
  {
    role: 'COMPLIANCE & AUDIT',
    focus: 'Grounded Guidance & Audit Trails',
    outcome: 'Verifies NeMo Guardrails boundaries, retrieval grounding, rail decisions, and immutable audit logs.',
    featured: true,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Why does Tavrions require GPU acceleration instead of CPU-only monitoring pipelines?',
    answer:
      'Tavrions processes high-cardinality telemetry at fleet scale, runs multivariate anomaly detection across millions of series, performs topology-graph correlation, executes capacity forecasting, and serves interactive investigation queries - all within alerting latency windows. CPU-only pipelines cannot meet ingestion throughput or interactive query latency at enterprise fleet scale.',
  },
  {
    question: 'What is Tavrions’s current NVIDIA integration status?',
    answer:
      'Tavrions uses NGC-hosted containers and Triton Inference Server in validation environments, builds TensorRT engines for anomaly-detection models, and applies RAPIDS cuDF in telemetry feature-engineering pilots, with NIM, NIM Operator, cuML/cuGraph, NeMo Retriever, NeMo Guardrails, NeMo Evaluator, KAI Scheduler/Run:ai, and DCGM slated across Q3-Q4 under NVIDIA AI Enterprise governance.',
  },
  {
    question: 'How does Tavrions prevent ungrounded remediation recommendations?',
    answer:
      'Investigation assistance routes through NIM microservices backed by NeMo Retriever over runbooks, architecture docs, and incident history, enforced by NeMo Guardrails with refusal and escalation rails for destructive actions, and logged for audit and NeMo Evaluator regression checks.',
  },
  {
    question: 'Is edge hardware part of Tavrions’s architecture?',
    answer:
      'Yes. Jetson Orin and IGX agents are part of the architecture for monitoring edge GPU fleets and industrial sites where telemetry must be collected locally and forwarded to the cloud control plane. No DRIVE deployment is planned.',
  },
];

const StatusBadge: React.FC<{ status: RecommendationStatus }> = ({ status }) => {
  const styles: Record<RecommendationStatus, string> = {
    Optimized: 'bg-[#9BE15D] text-[#23120B] border-[#23120B]',
    Investigate: 'bg-[#F8E2BC] text-[#23120B] border-[#23120B]',
    'Over-Provisioned': 'bg-[#F8A36B] text-[#23120B] border-[#23120B]',
  };

  return <span className={`px-3 py-1 text-sm font-mono font-bold rounded border whitespace-nowrap ${styles[status]}`}>{status}</span>;
};

export default function Product() {
  const [activeWorkloadId, setActiveWorkloadId] = useState<string>(SAMPLE_WORKLOADS[0].id);
  const [selectedStatus, setSelectedStatus] = useState<'All' | RecommendationStatus>('All');
  const [activeTab, setActiveTab] = useState<PlatformTabKey>('telemetry');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [roadmapQuarter, setRoadmapQuarter] = useState<'Q3' | 'Q4'>('Q3');

  const filteredWorkloads = useMemo(() => {
    if (selectedStatus === 'All') return SAMPLE_WORKLOADS;
    return SAMPLE_WORKLOADS.filter((item) => item.status === selectedStatus);
  }, [selectedStatus]);

  const activeWorkload = useMemo(() => {
    return filteredWorkloads.find((item) => item.id === activeWorkloadId) ?? filteredWorkloads[0] ?? SAMPLE_WORKLOADS[0];
  }, [filteredWorkloads, activeWorkloadId]);

  const currentTab = PLATFORM_TABS[activeTab];

  return (
    <div className="product-page tavrions-readable bg-[#FAF2E1] text-[#23120B] font-sans flex flex-col">
      {/* HERO BAND */}
      <section className="tavrions-stripes-cream pt-14 pb-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="inline-block bg-[#9BE15D] border-2 border-[#23120B] rounded px-3.5 py-1 text-sm font-extrabold shadow-[2px_2px_0px_#23120B] mb-5">
                AI Cloud Infrastructure Monitoring &amp; Optimization
              </div>

              <h1 className="text-5xl sm:text-[56px] font-black tracking-tight leading-[1.05] text-[#23120B]">
                One Clear Picture of <span className="text-[#4D7A00]">Your GPU Fleet.</span>
              </h1>

              <p className="mt-5 text-lg text-[#4A362C] leading-relaxed">
                Tavrions unifies metrics, logs, traces, Kubernetes events, cloud billing, and DCGM GPU telemetry into a
                GPU-accelerated platform for anomaly detection, root-cause correlation, and evidence-linked optimization.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={DASHBOARD_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="tavrions-btn bg-[#76B900] text-[#23120B] px-5 py-2.5 rounded text-base font-bold"
                >
                  Open Platform →
                </a>
                <a href="#sec-04" className="tavrions-btn bg-white text-[#23120B] px-5 py-2.5 rounded text-base font-bold">
                  GPU Topology
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="hidden sm:block absolute -top-4 bottom-0 left-1/2 -translate-x-1/2 w-32 bg-[#76B900] border-x-2 border-[#23120B]" />
              <div className="relative z-10 bg-white border-2 border-[#23120B] rounded-lg p-5 shadow-[5px_5px_0px_#23120B]">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#23120B]/20">
                  <div>
                    <span className="font-mono text-sm font-bold uppercase text-[#4D7A00]">TRITON OPTIMIZATION CONSOLE</span>
                    <h2 className="text-lg font-extrabold text-[#23120B]">Fleet Workload &amp; Recommendation Queue</h2>
                  </div>
                  <span className="font-mono text-sm font-bold bg-[#9BE15D] border border-[#23120B] px-2.5 py-1 rounded">
                    p95: 41ms
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {(['All', 'Optimized', 'Investigate', 'Over-Provisioned'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      aria-pressed={selectedStatus === status}
                      onClick={() => setSelectedStatus(status)}
                      className={`px-3 py-1 text-sm font-bold rounded border border-[#23120B] ${
                        selectedStatus === status ? 'bg-[#23120B] text-white' : 'bg-[#FAF2E1] text-[#23120B]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {filteredWorkloads.map((workload) => (
                    <button
                      key={workload.id}
                      type="button"
                      aria-pressed={activeWorkloadId === workload.id}
                      onClick={() => setActiveWorkloadId(workload.id)}
                      className={`w-full px-4 py-2.5 text-left rounded border border-[#23120B] flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
                        activeWorkloadId === workload.id ? 'bg-[#F8E2BC]' : 'bg-white hover:bg-[#FAF2E1]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2">
                          <span className="font-mono text-sm font-bold text-[#6C574B]">{workload.id}</span>
                          <span className="font-bold text-base text-[#23120B]">{workload.workload}</span>
                        </div>
                        <p className="text-sm text-[#5B473C] mt-0.5">
                          {workload.resource} · {workload.gpuType} · Util {workload.utilization}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <StatusBadge status={workload.status} />
                        <span className="font-mono text-sm font-bold text-[#5B473C]">{workload.latencyMs}ms</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-3 p-4 bg-[#FAF2E1] rounded border border-[#23120B]" aria-live="polite">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm font-extrabold mb-1.5">
                    <span>Rationale - {activeWorkload.id}</span>
                    <span className="font-mono text-[#4D7A00]">Cost {activeWorkload.monthlyCost}</span>
                  </div>
                  <p className="text-sm text-[#3B2A21] leading-relaxed">{activeWorkload.explanation}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {activeWorkload.signals.map((sig) => (
                      <span key={sig} className="px-2 py-0.5 text-sm font-mono font-bold bg-white border border-[#23120B] rounded">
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

      {/* DARK STRUCTURAL BAR */}
      <div className="bg-[#23120B] h-4 w-full" />

      <div className="flex-grow">
        {/* 01 - Warm Cream + 5 Colored Cards */}
        <section id="sec-01" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">01</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">
                  THE INFRASTRUCTURE MONITORING PROBLEM
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Telemetry is everywhere. Clarity is nowhere.
                </h2>
                <p className="text-base text-[#5B473C] mt-2 max-w-2xl">
                  Static thresholds and CPU-only pipelines cannot correlate fleet-scale telemetry or optimize GPU capacity
                  within alerting latency.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SECTION_01_CARDS.map((card) => (
                <div key={card.num} className={`tavrions-box ${card.cardBg} rounded-lg p-5 flex flex-col justify-between`}>
                  <div>
                    <div
                      className={`w-8 h-8 ${card.badgeBg} border border-[#23120B] rounded flex items-center justify-center font-mono text-sm font-extrabold mb-3.5 shadow-[2px_2px_0px_#23120B]`}
                    >
                      {card.num}
                    </div>
                    <h3 className="font-extrabold text-base text-[#23120B] leading-snug">{card.title}</h3>
                    <p className="mt-2 text-sm text-[#3B2A21] leading-relaxed">{card.body}</p>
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
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">02</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">HOW TAVRIONS WORKS</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">Three steps to a clear recommendation</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
              {SECTION_02_STEPS.map((item) => (
                <div key={item.step} className="relative tavrions-box bg-white rounded-lg p-5 pt-7">
                  <span className="absolute -top-3 left-4 bg-[#23120B] text-white font-mono text-sm font-bold px-2.5 py-1 rounded">
                    {item.step}
                  </span>
                  <div
                    aria-hidden="true"
                    className="w-8 h-8 bg-[#9BE15D] border border-[#23120B] rounded flex items-center justify-center font-mono text-base font-extrabold mb-3.5 shadow-[2px_2px_0px_#23120B]"
                  >
                    ✓
                  </div>
                  <h3 className="font-extrabold text-lg text-[#23120B]">{item.title}</h3>
                  <p className="mt-1.5 text-base text-[#4A362C] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 - Warm Cream + Bento Capabilities Grid */}
        <section id="sec-03" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">03</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">PLATFORM ARCHITECTURE</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Everything your cloud team needs in one place
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {SECTION_03_CAPABILITIES.slice(0, 2).map((cap) => (
                <div key={cap.title} className={`tavrions-box ${cap.cardBg} rounded-lg p-5`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 bg-[#9BE15D] border border-[#23120B] rounded flex items-center justify-center font-mono text-base font-bold"
                    >
                      ■
                    </span>
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded bg-[#FAF2E1] border border-[#23120B]">
                      {cap.metric}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-lg text-[#23120B]">{cap.title}</h3>
                  <p className="mt-1.5 text-base text-[#3B2A21] leading-relaxed">{cap.body}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
              {SECTION_03_CAPABILITIES.slice(2).map((cap) => (
                <div key={cap.title} className={`tavrions-box ${cap.cardBg} rounded-lg p-5`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 bg-white border border-[#23120B] rounded flex items-center justify-center font-mono text-base font-bold"
                    >
                      ◆
                    </span>
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded bg-white border border-[#23120B]">
                      {cap.metric}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-lg text-[#23120B]">{cap.title}</h3>
                  <p className="mt-1.5 text-base text-[#2E1E16] leading-relaxed">{cap.body}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#23120B] text-[#FAF2E1] rounded-lg px-5 py-4 border-2 border-[#23120B] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-base">
              <span className="font-mono font-bold text-[#9BE15D]">VALIDATION STATUS · NGC + TRITON + TENSORRT + RAPIDS cuDF</span>
              <span className="text-white/80">
                Production rollout planned for NIM, NIM Operator, NeMo stack, KAI/Run:ai &amp; DCGM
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
                  <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#23120B]">
                    COMPUTE &amp; HARDWARE JUSTIFICATION
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                    Powered by AWS EKS GPUs and NVIDIA AI Enterprise
                  </h2>
                  <p className="mt-3 text-base text-[#2E1E16] leading-relaxed">
                    AWS P5 (H100), P4d (A100), and G6/G5 (L4/A10G) tiers are validated for training, RAPIDS feature
                    generation, batch forecasting, and low-latency streaming detection. Jetson Orin and IGX edge agents
                    collect telemetry at industrial sites.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border-2 border-[#23120B] rounded-lg p-5 shadow-[5px_5px_0px_#23120B]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {COMPUTE_CARDS.map((c) => (
                    <div key={c.tier} className="bg-[#FAF2E1] border border-[#23120B] rounded-lg p-4">
                      <span className="font-mono text-sm font-extrabold text-[#4D7A00] block">{c.tier}</span>
                      <span className="font-mono text-sm font-bold text-[#23120B] block mt-1">{c.gain}</span>
                      <h3 className="font-extrabold text-base text-[#23120B] mt-2.5">{c.title}</h3>
                      <p className="mt-1.5 text-sm text-[#4A362C] leading-relaxed">{c.body}</p>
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
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">05</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">NVIDIA SDK INTEGRATION MATRIX</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">
                  Follow every signal, from telemetry to audit trail
                </h2>
              </div>
            </div>

            <div className="bg-white border-2 border-[#23120B] rounded-lg p-5 shadow-[4px_4px_0px_#23120B] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#23120B] font-mono text-sm uppercase text-[#6C574B]">
                    <th className="py-2.5 pr-5">NVIDIA Component</th>
                    <th className="py-2.5 pr-5">Tavrions Role</th>
                    <th className="py-2.5 pr-5">Target Benchmark</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#23120B]/15 text-base">
                  {SDK_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 pr-5 font-extrabold text-[#23120B]">{row.name}</td>
                      <td className="py-3 pr-5 text-[#3B2A21]">{row.role}</td>
                      <td className="py-3 pr-5 font-mono text-sm font-bold text-[#4D7A00]">{row.target}</td>
                      <td className="py-3">
                        <span className="font-mono text-sm font-bold px-2.5 py-1 rounded bg-[#FAF2E1] border border-[#23120B]">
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
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">06</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">CORE WORKFLOW PILLARS</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">One platform, three optimization workflows</h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-5">
              {(Object.keys(PLATFORM_TABS) as PlatformTabKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeTab === key}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 rounded text-base font-bold border-2 border-[#23120B] ${
                    activeTab === key ? 'bg-[#23120B] text-white shadow-[2px_2px_0px_#76B900]' : 'bg-white text-[#23120B]'
                  }`}
                >
                  {PLATFORM_TABS[key].label}
                </button>
              ))}
            </div>

            <div className="bg-white border-2 border-[#23120B] rounded-lg p-6 shadow-[4px_4px_0px_#23120B] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <h3 className="text-xl font-extrabold text-[#23120B]">{currentTab.headline}</h3>
                <p className="mt-2 text-base text-[#4A362C] leading-relaxed">{currentTab.copy}</p>
                <ul className="mt-4 space-y-2">
                  {currentTab.bullets.map((b) => (
                    <li key={b} className="text-base font-medium text-[#23120B] flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 bg-[#9BE15D] border border-[#23120B] rounded-sm shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-5 bg-[#FAF2E1] border border-[#23120B] rounded-lg p-5">
                <div className="font-mono text-sm font-bold text-[#6C574B] uppercase">Active Stack Telemetry</div>
                <div className="mt-3 space-y-2.5 text-base font-mono">
                  <div className="flex justify-between bg-white px-3 py-2 rounded border border-[#23120B]">
                    <span>Alert Latency</span>
                    <span className="font-bold">&lt; 50 ms</span>
                  </div>
                  <div className="flex justify-between bg-white px-3 py-2 rounded border border-[#23120B]">
                    <span>Policy Retrieval</span>
                    <span className="font-bold">&lt; 120 ms p95</span>
                  </div>
                  <div className="flex justify-between bg-white px-3 py-2 rounded border border-[#23120B]">
                    <span>Audit Trail</span>
                    <span className="font-bold text-[#4D7A00]">100% Grounded</span>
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
                  <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#9BE15D]">ADVANCED TECHNOLOGY ROADMAP</p>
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
                    className={`px-4 py-1.5 rounded text-base font-mono font-bold border ${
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
                    'Deploy DCGM exporters across cloud and edge GPU fleets.',
                    'Containerize Triton serving profiles for anomaly, forecasting, and assistant models.',
                    'Establish TensorRT engine CI for L4, A100, and H100 targets.',
                    'Migrate telemetry feature engineering to RAPIDS cuDF and topology analysis to cuGraph.',
                    'Stand up NIM microservices, NIM Operator, NeMo Retriever, Guardrails, and Evaluator suites.',
                    'Build NeMo Evaluator regression suites for detection and forecast quality.',
                  ]
                : [
                    'Benchmark cuDF/cuML pipelines against CPU baselines at fleet scale.',
                    'Deploy KAI Scheduler and Run:ai priority classes across mixed workloads.',
                    'Complete L4/A10G/A100/H100 cost-per-monitored-resource benchmarking.',
                    'Validate Jetson/IGX edge telemetry agents at industrial sites.',
                    'Implement GPU cost attribution and chargeback reporting.',
                    'Formalize NVIDIA AI Enterprise and NGC governance for production lifecycle.',
                  ]
              ).map((milestone, idx) => (
                <div key={milestone} className="bg-white/5 border border-white/20 rounded-lg p-5 flex items-start gap-4">
                  <span className="font-mono text-sm font-bold px-2.5 py-1 rounded bg-[#9BE15D] text-[#23120B] shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-base text-white/90 leading-relaxed">{milestone}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 - Warm Cream + Role Cards (4th Card Dark Highlight) */}
        <section id="sec-08" className="bg-[#FAF2E1] py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start gap-4 mb-10">
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">08</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">STAKEHOLDER ALIGNMENT</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#23120B] mt-1">Built for the teams that run cloud fleets</h2>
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
                      className="w-8 h-8 bg-[#9BE15D] text-[#23120B] border border-[#23120B] rounded flex items-center justify-center font-mono text-base font-extrabold mb-3.5"
                    >
                      ★
                    </span>
                    <p className={`font-mono text-sm font-bold uppercase ${lane.featured ? 'text-[#9BE15D]' : 'text-[#4D7A00]'}`}>
                      {lane.role}
                    </p>
                    <h3 className="font-extrabold text-lg mt-1.5">{lane.focus}</h3>
                    <p className={`mt-2 text-base leading-relaxed ${lane.featured ? 'text-white/80' : 'text-[#4A362C]'}`}>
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
              <p className="font-mono text-sm font-extrabold uppercase tracking-widest text-[#23120B]">
                09 · ENVIRONMENT &amp; INCEPTION CREDITS
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#23120B] mt-1">
                Designed for fleet-scale telemetry and AWS GPU validation
              </h2>
              <p className="text-base text-[#23120B]/85 mt-1">
                Production domain: tavrions.net · AWS GPU credits requested for Triton, TensorRT, RAPIDS, NIM, NeMo
                Evaluator &amp; DCGM benchmarking
              </p>
            </div>
            <a
              href={DASHBOARD_URL}
              target="_blank"
              rel="noreferrer"
              className="tavrions-btn bg-white text-[#23120B] px-5 py-2.5 rounded text-base font-extrabold shrink-0"
            >
              Visit Platform →
            </a>
          </div>
        </section>

        {/* 10 - Graph Grid + FAQ Accordion */}
        <section id="sec-10" className="tavrions-grid py-16 px-6 sm:px-10 border-b-2 border-[#23120B]">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-9">
              <span className="text-4xl sm:text-5xl font-black text-[#4D7A00] leading-none">10</span>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#6C574B]">TECHNICAL FAQ</p>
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
                      className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 text-base font-extrabold text-[#23120B]"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-[#9BE15D] border border-[#23120B] inline-flex items-center justify-center text-sm shrink-0"
                        >
                          +
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <span aria-hidden="true" className="font-mono text-base shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      id={panelId}
                      hidden={!isOpen}
                      className="px-5 pb-4 pt-1.5 text-base text-[#4A362C] leading-relaxed border-t border-[#23120B]/15"
                    >
                      {item.answer}
                    </div>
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
