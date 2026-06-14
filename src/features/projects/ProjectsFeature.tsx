import Header from '../../components/Header';
import { StatCard } from '../../components/shared';
import { Chip } from '../../components/ui';
import { useProjects } from '../../hooks/useProjects';

const projects = [
  { id: 'PRJ-001', name: 'Design System v2',     lead: 'Sarah K.',  team: 4, progress: 78, status: 'active',    due: 'Jun 28, 2026' },
  { id: 'PRJ-002', name: 'API Gateway Refactor',  lead: 'Mark T.',   team: 3, progress: 45, status: 'active',    due: 'Jul 15, 2026' },
  { id: 'PRJ-003', name: 'Mobile App Lite',       lead: 'Anna L.',   team: 6, progress: 92, status: 'active',    due: 'Jun 20, 2026' },
  { id: 'PRJ-004', name: 'Data Pipeline',         lead: 'James R.',  team: 2, progress: 20, status: 'paused',    due: 'Aug 01, 2026' },
  { id: 'PRJ-005', name: 'Auth Microservice',     lead: 'Priya M.',  team: 3, progress: 60, status: 'active',    due: 'Jul 05, 2026' },
  { id: 'PRJ-006', name: 'Reporting Dashboard',   lead: 'Lucas G.',  team: 5, progress: 100,status: 'completed', due: 'Jun 01, 2026' },
];

const statusChip: Record<string, string> = {
  active: 'success', paused: 'warning', completed: 'dark',
};

export default function ProjectsFeature() {
  const {} = useProjects();

  return (
    <>
      <Header
        title="Projects"
        subtitle="Track and manage all active projects across your organisation."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
        actions={<button className="btn btn-primary btn-sm">+ New Project</button>}
      />

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total',     value: String(projects.length) },
          { label: 'Active',    value: String(projects.filter(p => p.status === 'active').length) },
          { label: 'Paused',    value: String(projects.filter(p => p.status === 'paused').length) },
          { label: 'Completed', value: String(projects.filter(p => p.status === 'completed').length) },
        ].map(s => <StatCard key={s.label} label={s.label} value={s.value} />)}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">All Projects</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost btn-sm">Filter</button>
            <button className="btn btn-outline btn-sm">Sort</button>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Project</th><th>Lead</th><th>Team</th>
                <th>Progress</th><th>Status</th><th>Due</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{p.id}</td>
                  <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{p.name}</td>
                  <td>{p.lead}</td>
                  <td>{p.team}</td>
                  <td style={{ minWidth: 140 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar-track" style={{ flex: 1 }}>
                        <div className="progress-bar-fill" style={{ width: `${p.progress}%` }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', width: 32, textAlign: 'right' }}>{p.progress}%</span>
                    </div>
                  </td>
                  <td><Chip variant={statusChip[p.status] ?? 'default'}>{p.status}</Chip></td>
                  <td style={{ fontSize: '0.82rem' }}>{p.due}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm">View</button>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
