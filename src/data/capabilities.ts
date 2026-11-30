// Capabilities, grouped as in the BA report. Used on Home and /features.
import type { ArtIconSlug } from './images';

export type CapabilityIcon = 'registry' | 'services' | 'utilisation' | 'monitoring' | 'incident' | 'cost' | 'dashboard' | 'search' | 'history' | 'roles';

export interface Capability {
  id: string;
  icon: CapabilityIcon;
  /** Brand icon from design/source. Falls back to the line icon when not set. */
  image?: ArtIconSlug;
  title: string;
  short: string;
  detail: string;
  records: string[];
}

export interface CapabilityGroup {
  id: string;
  title: string;
  intro: string;
  items: Capability[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'inventory',
    title: 'Resources and services',
    intro: 'The foundation: a clear inventory of what you run, where it runs and who owns it.',
    items: [
      {
        id: 'registry',
        image: 'cloud-resource-registry',
        icon: 'registry',
        title: 'Cloud resource registry',
        short: 'Every compute, storage, database and network resource in one searchable list, with owner and environment.',
        detail:
          'Register each resource once and keep its details current: type, provider and region as text fields, environment, owner, tags and status. The registry becomes the shared reference your other records point to.',
        records: ['Resource type, region and environment', 'Owner and team', 'Tags and lifecycle status', 'Links to services, incidents and costs'],
      },
      {
        id: 'services',
        image: 'infrastructure-service-management',
        icon: 'services',
        title: 'Infrastructure service management',
        short: 'Keep service configurations and the resources behind each service on record.',
        detail:
          'Describe the services your teams run, their configuration notes and dependencies, and link them to the resources they use. Changes are kept in the activity history.',
        records: ['Service name, purpose and owner', 'Configuration notes and versions', 'Linked resources and dependencies', 'Service health status'],
      },
    ],
  },
  {
    id: 'operations',
    title: 'Operations',
    intro: 'Utilisation, monitoring and incident records that help teams see and respond to what is happening.',
    items: [
      {
        id: 'utilisation',
        image: 'resource-utilisation-records',
        icon: 'utilisation',
        title: 'Resource utilisation records',
        short: 'Record CPU, memory, storage and network utilisation and review the trend per resource.',
        detail:
          'Add utilisation values per resource and period. Reports show which resources run hot or sit idle, which supports planning conversations with numbers your team has checked.',
        records: ['CPU, memory, storage and network values', 'Period and source notes', 'Thresholds for review', 'Trend reports per resource'],
      },
      {
        id: 'monitoring',
        image: 'infrastructure-monitoring',
        icon: 'monitoring',
        title: 'Infrastructure monitoring records',
        short: 'Log monitoring entries and service health so status is visible to everyone.',
        detail:
          'Keep monitoring observations and service health entries in one place, tied to the services and resources they relate to, instead of scattered across messages and notes.',
        records: ['Health status per service', 'Monitoring observations and checks', 'Linked alerts', 'Status history'],
      },
      {
        id: 'incidents',
        image: 'incident-and-alert-management',
        icon: 'incident',
        title: 'Incident and alert management',
        short: 'Open, assign, investigate and resolve incidents, with severity and a full timeline.',
        detail:
          'Record alerts and incidents with severity, affected services and an assignee. Move them from open to investigating to resolved and keep the notes, so post-incident reviews start from facts.',
        records: ['Severity and status', 'Affected services and resources', 'Assignee and timeline notes', 'Resolution summary'],
      },
    ],
  },
  {
    id: 'finance',
    title: 'Cloud cost',
    intro: 'Spend records that finance and engineering can read the same way.',
    items: [
      {
        id: 'costs',
        image: 'surprise-costs',
        icon: 'cost',
        title: 'Cloud cost tracking',
        short: 'Record spend by period, environment and category, then compare and report.',
        detail:
          'Enter or import cost records per billing period, environment and category such as compute, storage and network. Close periods when they are reviewed and keep the documentation with them.',
        records: ['Cost per period and environment', 'Categories and services', 'Period close and notes', 'Comparison reports'],
      },
    ],
  },
  {
    id: 'insight',
    title: 'Insight and control',
    intro: 'Tools that sit across every record type.',
    items: [
      {
        id: 'dashboard',
        icon: 'dashboard',
        title: 'Analytics dashboard',
        short: 'Summaries of resources, utilisation, incidents and costs on one screen.',
        detail: 'The dashboard summarises the records your team keeps, so reviews and stand-ups start from the same view.',
        records: ['Resource and service counts', 'Open incidents by severity', 'Utilisation summaries', 'Cost by period and category'],
      },
      {
        id: 'search',
        icon: 'search',
        title: 'Search and filtering',
        short: 'Find any record by name, tag, owner, environment or status.',
        detail: 'Search across record types and filter lists down to what matters for the question you are answering.',
        records: ['Full text search', 'Filters by environment, owner and status', 'Saved views for regular reviews'],
      },
      {
        id: 'history',
        image: 'a-visible-history',
        icon: 'history',
        title: 'Activity history',
        short: 'See who changed which record and when.',
        detail: 'Every create, update and status change is kept in an activity history, which supports audits and handovers.',
        records: ['Change log per record', 'User and timestamp', 'Before and after values'],
      },
      {
        id: 'roles',
        image: 'access-by-role',
        icon: 'roles',
        title: 'Role based access',
        short: 'Administrator, Cloud Engineer, DevOps Engineer and FinOps Analyst roles.',
        detail: 'Access follows four roles, so each person sees and edits the records that match their work.',
        records: ['Four built-in roles', 'Administrator managed access', 'Role aware screens'],
      },
    ],
  },
];

/** The six capabilities shown on the home page. */
export const homeCapabilities = capabilityGroups.flatMap((g) => g.items).filter((c) =>
  ['registry', 'services', 'utilisation', 'monitoring', 'incidents', 'costs'].includes(c.id),
);
