import Header from '../../components/Header';
import { StatCard } from '../../components/shared';
import { useAnalytics } from '../../hooks/useAnalytics';

const kpis = [
  { label: 'Page Views',      value: '1.2M',   change: '+18.3%', trend: 'positive' },
  { label: 'Unique Visitors', value: '340K',   change: '+9.7%',  trend: 'positive' },
  { label: 'Avg. Session',    value: '3m 42s', change: '+0.4%',  trend: 'positive' },
  { label: 'Conversion Rate', value: '4.8%',   change: '-0.6%',  trend: 'negative' },
];

const topPages = [
  { page: '/dashboard', views: 42800, bounce: '28%', time: '4m 12s' },
  { page: '/analytics', views: 31200, bounce: '32%', time: '3m 44s' },
  { page: '/users',     views: 18900, bounce: '41%', time: '2m 58s' },
  { page: '/reports',   views: 14300, bounce: '36%', time: '3m 20s' },
  { page: '/settings',  views:  9800, bounce: '55%', time: '1m 45s' },
];

const lineData = [30,55,40,70,60,90,75,100,85,110,95,130];
const W = 560, H = 140, maxV = Math.max(...lineData);
const pts = lineData.map((v,i) => ({ x: (i/(lineData.length-1))*W, y: H-(v/maxV)*H }));
const polyline = pts.map(p=>`${p.x},${p.y}`).join(' ');
const area = `M${pts[0].x},${H} `+pts.map(p=>`L${p.x},${p.y}`).join(' ')+` L${pts[pts.length-1].x},${H} Z`;

export default function AnalyticsFeature() {
  const {} = useAnalytics();

  return (
    <>
      <Header
        title="Analytics"
        subtitle="Traffic and engagement metrics."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Analytics' }]}
        actions={<button className="btn btn-primary btn-sm">Export CSV</button>}
      />
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {kpis.map((k) => (
          <StatCard
            key={k.label}
            label={k.label}
            value={k.value}
            change={k.change}
            trend={k.trend as any}
          />
        ))}
      </div>

      <div className="content-grid" style={{ marginBottom: 20 }}>
        <div className="card col-8">
          <div className="card-header"><div className="card-title">Visitor Trend</div></div>
          <div className="card-body">
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 160, overflow: 'visible' }}>
              {[0,0.25,0.5,0.75,1].map((t,i) => (
                <line key={i} x1={0} y1={H*t} x2={W} y2={H*t} stroke="var(--color-border)" strokeWidth={1} strokeDasharray="4 4" />
              ))}
              <path d={area} fill="var(--color-accent)" opacity={0.06} />
              <polyline points={polyline} fill="none" stroke="var(--color-accent)" strokeWidth={2} strokeLinejoin="round" />
              {pts.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r={3} fill="var(--color-accent)" />)}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
              {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m=><span key={m}>{m}</span>)}
            </div>
          </div>
        </div>
        <div className="card col-4">
          <div className="card-header"><div className="card-title">Channels</div></div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[{ label:'Organic',pct:48},{ label:'Direct',pct:27},{ label:'Referral',pct:15},{ label:'Social',pct:10}].map(c=>(
              <div key={c.label}>
                <div style={{ display:'flex',justifyContent:'space-between',fontSize:'0.8rem',marginBottom:4 }}>
                  <span style={{ color:'var(--color-text-secondary)' }}>{c.label}</span>
                  <span style={{ fontWeight:600 }}>{c.pct}%</span>
                </div>
                <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width:`${c.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Top Pages</div></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Page</th><th>Views</th><th>Bounce Rate</th><th>Avg. Time</th></tr></thead>
            <tbody>
              {topPages.map(r=>(
                <tr key={r.page}>
                  <td style={{ fontFamily:'monospace',fontSize:'0.82rem',fontWeight:500,color:'var(--color-text-primary)' }}>{r.page}</td>
                  <td>{r.views.toLocaleString()}</td><td>{r.bounce}</td><td>{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
