import { IllustrativeLabel } from './Bits';

const box = (x: number, y: number, w: number, h: number, fill: string, title: string, lines: string[], key: string) => (
  <g key={key}>
    <rect x={x + 6} y={y + 6} width={w} height={h} rx={12} fill="#260707" />
    <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke="#260707" strokeWidth={3} />
    <text x={x + 18} y={y + 34} className="arch-title">
      {title}
    </text>
    {lines.map((l, i) => (
      <text key={l} x={x + 18} y={y + 60 + i * 22} className="arch-line">
        {l}
      </text>
    ))}
  </g>
);

const arrowDef = (id: string) => (
  <defs>
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#260707" />
    </marker>
  </defs>
);

const appLines = ['PHP', 'Sign in and 4 roles', 'Record modules', 'Dashboard and reports', 'Search and filters', 'Activity history', 'Management APIs'];
const label =
  'Diagram: browsers on desktop, tablet and phone talk to the Laravel application, which handles sign in and roles, record modules, reporting, search, activity history and APIs, and stores records in a SQL database.';

/** Simple layer diagram of the application, with a vertical version for phones. */
export function ArchitectureDiagram() {
  return (
    <figure className="demo-card arch">
      <div className="demo-top">
        <IllustrativeLabel />
        <span className="demo-note mono">Simplified diagram</span>
      </div>
      <svg className="arch-horizontal" viewBox="0 0 920 360" role="img" aria-label={label}>
        {arrowDef('arch-arrow-h')}
        {box(20, 110, 220, 140, '#FFFFFF', 'Browser', ['Desktop, tablet, phone', 'Responsive web app', 'HTTPS'], 'b')}
        {box(330, 30, 300, 300, '#FFECCB', 'Laravel application', appLines, 'a')}
        {box(720, 110, 180, 140, '#9FED72', 'SQL database', ['Structured records', 'Relationships'], 'd')}
        <path d="M246 180 H322" stroke="#260707" strokeWidth={3} markerEnd="url(#arch-arrow-h)" markerStart="url(#arch-arrow-h)" />
        <path d="M636 180 H712" stroke="#260707" strokeWidth={3} markerEnd="url(#arch-arrow-h)" markerStart="url(#arch-arrow-h)" />
      </svg>
      <svg className="arch-vertical" viewBox="0 0 360 650" role="img" aria-label={label}>
        {arrowDef('arch-arrow-v')}
        {box(14, 14, 326, 120, '#FFFFFF', 'Browser', ['Desktop, tablet, phone', 'Responsive web app'], 'vb')}
        {box(14, 190, 326, 260, '#FFECCB', 'Laravel application', appLines, 'va')}
        {box(14, 506, 326, 120, '#9FED72', 'SQL database', ['Structured records', 'Relationships'], 'vd')}
        <path d="M177 142 V182" stroke="#260707" strokeWidth={3} markerEnd="url(#arch-arrow-v)" markerStart="url(#arch-arrow-v)" />
        <path d="M177 458 V498" stroke="#260707" strokeWidth={3} markerEnd="url(#arch-arrow-v)" markerStart="url(#arch-arrow-v)" />
      </svg>
      <figcaption className="sr-only">Simplified architecture of the Tavrions web application.</figcaption>
    </figure>
  );
}
