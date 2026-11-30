export interface FaqItem {
  q: string;
  a: string[];
}

export const faq: FaqItem[] = [
  {
    q: 'What does Tavrions do today?',
    a: [
      'Tavrions is a web application where your team keeps cloud infrastructure records in one place: resources, services and their configurations, utilisation values, monitoring and service health entries, incidents, alerts and cloud cost records.',
      'On top of those records you get an analytics dashboard, search, filtering, reports and an activity history.',
    ],
  },
  {
    q: 'What does it not do?',
    a: [
      'It does not provision infrastructure, change your cloud settings or optimise resources on its own. It does not read live data from your cloud accounts. The information in Tavrions is the information your team enters and maintains, and the value comes from keeping it organised, reviewable and consistent.',
    ],
  },
  {
    q: 'Does Tavrions connect to AWS, Azure or Google Cloud?',
    a: [
      'No. Connections to cloud providers are not part of the initial scope. Records are added and updated by your team inside the application. If provider connections are added in future, we will describe them clearly when they exist.',
    ],
  },
  {
    q: 'Who can see and change our data?',
    a: [
      'Access is role based. The application has four roles: Administrator, Cloud Engineer, DevOps Engineer and FinOps Analyst. Administrators decide who has which role, and the activity history records who changed what and when.',
    ],
  },
  {
    q: 'How do we start?',
    a: [
      'Book a demo through the website, and the Tavrions team will walk you through the application and your use case. For larger organizations, the enterprise engagement option covers licensing and rollout planning.',
    ],
  },
  {
    q: 'Why use Tavrions instead of spreadsheets?',
    a: [
      'Spreadsheets scatter your data and have no roles or history. Tavrions keeps everything in one place, with ownership, access control, and an activity log.',
    ],
  },
];
