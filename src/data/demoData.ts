// Sample data for the illustrative demos. All numbers are invented examples.

export type EnvId = 'production' | 'staging' | 'development';

export const environments: { id: EnvId; label: string }[] = [
  { id: 'production', label: 'Production' },
  { id: 'staging', label: 'Staging' },
  { id: 'development', label: 'Development' },
];

export const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

/** Monthly sample cost in USD thousands, per environment. */
export const monthlyCost: Record<EnvId, number[]> = {
  production: [18.4, 19.1, 20.6, 19.8, 21.2, 22.5],
  staging: [5.2, 5.6, 5.1, 6.3, 6.0, 5.8],
  development: [3.1, 3.4, 3.9, 3.6, 4.2, 3.7],
};

export type CostCategory = 'compute' | 'storage' | 'network' | 'other';

export const categories: { id: CostCategory; label: string }[] = [
  { id: 'compute', label: 'Compute' },
  { id: 'storage', label: 'Storage' },
  { id: 'network', label: 'Network' },
  { id: 'other', label: 'Other' },
];

/** Category share of the latest month, per environment (fractions, sum to 1). */
export const categoryShare: Record<EnvId, Record<CostCategory, number>> = {
  production: { compute: 0.54, storage: 0.21, network: 0.17, other: 0.08 },
  staging: { compute: 0.46, storage: 0.28, network: 0.12, other: 0.14 },
  development: { compute: 0.38, storage: 0.34, network: 0.08, other: 0.2 },
};

export type Severity = 'critical' | 'warning' | 'minor';
export type IncidentStatus = 'open' | 'investigating' | 'resolved';

export interface SampleIncident {
  id: string;
  title: string;
  severity: Severity;
  status: IncidentStatus;
  service: string;
  initials: string;
  opened: string;
  notes: string[];
}

export const sampleIncidents: SampleIncident[] = [
  {
    id: 'INC-1042',
    title: 'Checkout API error rate above threshold',
    severity: 'critical',
    status: 'open',
    service: 'checkout-api (production)',
    initials: 'RK',
    opened: 'Today 09:12',
    notes: ['Alert recorded from monitoring entry', 'Assigned to on-call engineer'],
  },
  {
    id: 'INC-1039',
    title: 'Disk usage at 88% on reporting database',
    severity: 'warning',
    status: 'open',
    service: 'reports-db (production)',
    initials: 'SN',
    opened: 'Today 07:40',
    notes: ['Utilisation record flagged for review'],
  },
  {
    id: 'INC-1036',
    title: 'Slow responses on search service',
    severity: 'warning',
    status: 'investigating',
    service: 'search-svc (staging)',
    initials: 'AM',
    opened: 'Yesterday 16:05',
    notes: ['Linked to recent configuration change', 'Rollback planned for 18:00'],
  },
  {
    id: 'INC-1031',
    title: 'Certificate renewal reminder missed',
    severity: 'minor',
    status: 'investigating',
    service: 'edge-gateway (development)',
    initials: 'JT',
    opened: 'Yesterday 11:30',
    notes: ['Owner confirmed, renewal scheduled'],
  },
  {
    id: 'INC-1027',
    title: 'Queue backlog on image workers',
    severity: 'critical',
    status: 'resolved',
    service: 'media-workers (production)',
    initials: 'PL',
    opened: 'Mon 14:22',
    notes: ['Workers scaled by the team', 'Resolution summary recorded'],
  },
  {
    id: 'INC-1024',
    title: 'Unused volumes found in staging',
    severity: 'minor',
    status: 'resolved',
    service: 'storage (staging)',
    initials: 'DW',
    opened: 'Mon 10:02',
    notes: ['Volumes reviewed and removed', 'Cost record updated'],
  },
];

export const gauges = [
  { id: 'cpu', label: 'CPU', value: 64 },
  { id: 'memory', label: 'Memory', value: 78 },
  { id: 'storage', label: 'Storage', value: 46 },
  { id: 'network', label: 'Network', value: 91 },
];

export type TickerKind = 'ok' | 'warn' | 'crit';

export const tickerEvents: { kind: TickerKind; text: string }[] = [
  { kind: 'ok', text: 'Resource registered: api-gateway-02' },
  { kind: 'ok', text: 'Utilisation record added: reports-db' },
  { kind: 'ok', text: 'Incident resolved: INC-1027' },
  { kind: 'ok', text: 'Cost period closed: October' },
  { kind: 'warn', text: 'Alert recorded: disk usage 88%' },
  { kind: 'ok', text: 'Service updated: search-svc config v14' },
  { kind: 'crit', text: 'Incident opened: INC-1042' },
  { kind: 'ok', text: 'Monitoring record added: edge-gateway' },
  { kind: 'ok', text: 'Owner assigned: media-workers' },
];
