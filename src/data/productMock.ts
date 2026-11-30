// MOCK CONTENT for the product page. Replace together with src/pages/Product.tsx
// when the tech team provides the real product page.

export const productMock = {
  eyebrow: 'Product',
  title: 'The Tavrions application, in plain words',
  dashboardButton: 'Open the dashboard',
  intro:
    'Tavrions is a responsive web application. Your team signs in from a browser on a laptop, tablet or phone, keeps infrastructure records up to date and reviews dashboards and reports.',
  plainWords: [
    { title: 'Responsive web application', body: 'Works in modern browsers on desktop, tablet and phone. Nothing to install.' },
    { title: 'PHP and Laravel', body: 'The application is built with PHP on the Laravel framework.' },
    { title: 'SQL database', body: 'Records are stored in a relational SQL database with clear structure and relationships.' },
    { title: 'Infrastructure management APIs', body: 'Application APIs for creating, reading and updating resource, service, incident and cost records.' },
    { title: 'Cost and utilisation reporting', body: 'Reports and dashboard summaries built from the records your team maintains.' },
    { title: 'Role based authentication', body: 'Sign in with your account. Four roles decide what each person can view and change.' },
  ],
  previewTitle: 'Application preview',
  previewIntro: 'Sample screens recreated in code to show how records come together. All values are invented.',
  architectureTitle: 'How it fits together',
  architectureIntro: 'A simple view of the application layers.',
  techTitle: 'Proposed technology foundation',
  techDisclaimer:
    "Proposed technology positioning only. These technologies are shown to explain the AI and accelerated computing ecosystem Tavrions could build on. They are not part of Tavrions' core application and are not integrated or deployed in it.",
  techCards: [
    { name: 'NVIDIA RAPIDS', role: 'Proposed accelerated infrastructure data analytics', body: 'Could support faster analysis of large sets of utilisation and cost records.' },
    { name: 'NVIDIA CUDA', role: 'Proposed accelerated computing', body: 'The parallel computing platform that accelerated analytics would run on.' },
    { name: 'NVIDIA NeMo Agent Toolkit', role: 'Proposed agent-based operational workflows', body: 'Could support assistant style workflows that help teams work through their records.' },
    { name: 'NVIDIA Nemotron', role: 'Proposed language model foundation', body: 'A family of language models that could underpin summaries and question answering.' },
    { name: 'NVIDIA NIM', role: 'Proposed model deployment option', body: 'A way to package and serve models, should AI features be added.' },
  ],
  trademarkNote:
    'NVIDIA, RAPIDS, CUDA, NeMo, Nemotron and NIM are trademarks of NVIDIA Corporation. Tavrions is not affiliated with or endorsed by NVIDIA.',
};
