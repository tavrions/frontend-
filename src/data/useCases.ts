export interface UseCase {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
}

export const useCases: UseCase[] = [
  {
    id: 'monitoring',
    label: 'Infrastructure monitoring',
    title: 'Know the state of every service, on record',
    body: 'Keep monitoring entries and service health notes next to the resources and services they describe, so the whole team reads the same picture.',
    points: [
      'Log monitoring records and health status per service',
      'Link alerts and incidents to the affected resources',
      'Review history before changes or reviews',
    ],
  },
  {
    id: 'planning',
    label: 'Resource optimisation planning',
    title: 'Plan with utilisation records, not guesses',
    body: 'Record CPU, memory, storage and network utilisation for each resource, then review the trends when you plan resizing, clean-up or new capacity.',
    points: [
      'Spot under-used and over-used resources in reports',
      'Keep planning notes beside the numbers',
      'Share a consistent view with infrastructure managers',
    ],
  },
  {
    id: 'finops',
    label: 'FinOps and cost visibility',
    title: 'Explain cloud spend by environment and category',
    body: 'Keep cost records per period, environment and category, then compare periods and share reports that finance and engineering both understand.',
    points: [
      'Track spend for compute, storage, network and more',
      'Close cost periods and keep the documentation',
      'Compare environments and periods side by side',
    ],
  },
];
