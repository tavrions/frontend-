// "Built for teams like yours" role scenarios.
// These are role scenarios, not customer quotes. Do not add names, company names
// or quotation marks here. Real customer words belong in testimonials.ts.

export interface TeamScenario {
  role: string;
  challenge: string;
  helps: string;
}

export const teamScenarios: TeamScenario[] = [
  {
    role: 'Cloud Engineer',
    challenge: 'Resource details live in several consoles, sheets and wiki pages.',
    helps: 'One registry for every resource, with owner, environment and status on record.',
  },
  {
    role: 'DevOps Engineer',
    challenge: 'Incidents and alerts are spread across chats, so follow-up gets lost.',
    helps: 'Incidents and alerts sit on one board with severity, assignee and history.',
  },
  {
    role: 'Infrastructure Manager',
    challenge: 'Planning meetings start with hunting for up-to-date utilisation numbers.',
    helps: 'Utilisation and monitoring records roll up into dashboards ready to review.',
  },
  {
    role: 'FinOps Analyst',
    challenge: 'Cloud spend is hard to explain by environment, service or category.',
    helps: 'Cost records grouped by period and category make spend reports consistent.',
  },
  {
    role: 'System Administrator',
    challenge: 'It is unclear who changed a record and when it happened.',
    helps: 'Role based access and an activity history keep every change accountable.',
  },
];
