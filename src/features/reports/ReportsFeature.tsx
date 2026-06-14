import Header from '../../components/Header';
import { StatCard } from '../../components/shared';
import { Chip } from '../../components/ui';
import { useReports } from '../../hooks/useReports';

const reports = [
  { id: 'RPT-001', name: 'Q2 Revenue Summary',    type: 'Financial', size: '1.2 MB', date: 'Jun 10, 2026', status: 'ready'    },
  { id: 'RPT-002', name: 'Monthly User Growth',    type: 'Analytics', size: '840 KB', date: 'Jun 08, 2026', status: 'ready'    },
  { id: 'RPT-003', name: 'Infrastructure Audit',   type: 'Technical', size: '3.4 MB', date: 'Jun 05, 2026', status: 'ready'    },
  { id: 'RPT-004', name: 'Marketing Campaign ROI', type: 'Marketing', size: '600 KB', date: 'Jun 03, 2026', status: 'ready'    },
  { id: 'RPT-005', name: 'Q3 Forecast Draft',      type: 'Financial', size: '—',      date: 'Generating…',  status: 'pending'  },
  { id: 'RPT-006', name: 'Security Compliance',    type: 'Technical', size: '2.1 MB', date: 'May 28, 2026', status: 'ready'    },
];

const statusChip: Record<string, string> = { ready:'success', pending:'warning', archived:'default' };
const typeChip: Record<string, string> = { Financial:'dark', Analytics:'default', Technical:'default', Marketing:'warning' };

export default function ReportsFeature() {
  const {} = useReports();

  return (
    <>
      <Header
        title="Reports"
        subtitle="Generate, schedule, and download your reports."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Reports' }]}
        actions={<button className="btn btn-primary btn-sm">+ Generate Report</button>}
      />
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[{label:'Total',value:'147'},{label:'Today',value:'6'},{label:'Scheduled',value:'12'},{label:'Storage',value:'4.2 GB'}].map(s=>(
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>
      <div className="alert alert-info" style={{ marginBottom: 20 }}>
        <span>ℹ</span><span>Report RPT-005 is currently being generated.</span>
      </div>
      <div className="card">
        <div className="card-header"><div className="card-title">All Reports</div></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Type</th><th>Size</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {reports.map(r=>(
                <tr key={r.id}>
                  <td style={{ fontFamily:'monospace',fontSize:'0.78rem' }}>{r.id}</td>
                  <td style={{ fontWeight:500,color:'var(--color-text-primary)' }}>{r.name}</td>
                  <td><Chip variant={typeChip[r.type]??'default'}>{r.type}</Chip></td>
                  <td>{r.size}</td><td>{r.date}</td>
                  <td><Chip variant={statusChip[r.status]}>{r.status}</Chip></td>
                  <td><button className="btn btn-ghost btn-sm" disabled={r.status!=='ready'}>↓ Download</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
