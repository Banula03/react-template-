import Header from '../../components/Header';
import { StatCard } from '../../components/shared';
import { Chip } from '../../components/ui';
import { useTasks } from '../../hooks/useTasks';

const tasks = [
  { id: 'TSK-001', title: 'Design token audit',          project: 'Design System v2',   assignee: 'Sarah K.',  priority: 'high',   status: 'in-progress', due: 'Jun 16, 2026' },
  { id: 'TSK-002', title: 'Set up CI/CD pipeline',       project: 'API Gateway Refactor',assignee: 'Mark T.',   priority: 'high',   status: 'todo',        due: 'Jun 18, 2026' },
  { id: 'TSK-003', title: 'Write unit tests',            project: 'Mobile App Lite',    assignee: 'Anna L.',   priority: 'medium', status: 'in-progress', due: 'Jun 20, 2026' },
  { id: 'TSK-004', title: 'Database schema migration',   project: 'Data Pipeline',      assignee: 'James R.',  priority: 'low',    status: 'blocked',     due: 'Jul 01, 2026' },
  { id: 'TSK-005', title: 'OAuth token refresh logic',   project: 'Auth Microservice',  assignee: 'Priya M.',  priority: 'high',   status: 'todo',        due: 'Jun 22, 2026' },
  { id: 'TSK-006', title: 'Chart component integration', project: 'Reporting Dashboard',assignee: 'Lucas G.',  priority: 'medium', status: 'done',        due: 'Jun 01, 2026' },
  { id: 'TSK-007', title: 'Accessibility review',        project: 'Design System v2',   assignee: 'Yuki T.',   priority: 'medium', status: 'todo',        due: 'Jun 25, 2026' },
];

const statusChip: Record<string, string> = {
  todo: 'default', 'in-progress': 'warning', done: 'success', blocked: 'danger',
};
const priorityChip: Record<string, string> = {
  high: 'dark', medium: 'default', low: 'default',
};

export default function TasksFeature() {
  const {} = useTasks();

  return (
    <>
      <Header
        title="Tasks"
        subtitle="View and manage all tasks assigned across projects."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Tasks' }]}
        actions={<button className="btn btn-primary btn-sm">+ New Task</button>}
      />

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total',       value: String(tasks.length) },
          { label: 'In Progress', value: String(tasks.filter(t => t.status === 'in-progress').length) },
          { label: 'Blocked',     value: String(tasks.filter(t => t.status === 'blocked').length) },
          { label: 'Done',        value: String(tasks.filter(t => t.status === 'done').length) },
        ].map(s => <StatCard key={s.label} label={s.label} value={s.value} />)}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">All Tasks</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost btn-sm">Filter</button>
            <button className="btn btn-outline btn-sm">Sort</button>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Title</th><th>Project</th><th>Assignee</th>
                <th>Priority</th><th>Status</th><th>Due</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(t => (
                <tr key={t.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{t.id}</td>
                  <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{t.title}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>{t.project}</td>
                  <td>{t.assignee}</td>
                  <td><Chip variant={priorityChip[t.priority] ?? 'default'}>{t.priority}</Chip></td>
                  <td><Chip variant={statusChip[t.status] ?? 'default'}>{t.status}</Chip></td>
                  <td style={{ fontSize: '0.82rem' }}>{t.due}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                      <button className="btn btn-ghost btn-sm">⋯</button>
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
