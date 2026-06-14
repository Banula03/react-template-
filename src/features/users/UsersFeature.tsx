import Header from '../../components/Header';
import { StatCard } from '../../components/shared';
import { Chip } from '../../components/ui';
import { useUsers } from '../../hooks/useUsers';

const users = [
  { id:'USR-001', name:'Sarah Kim',    email:'sarah.k@company.com',  role:'Admin',  status:'active',   joined:'Jan 12, 2025' },
  { id:'USR-002', name:'Mark Torres',  email:'mark.t@company.com',   role:'Editor', status:'active',   joined:'Feb 04, 2025' },
  { id:'USR-003', name:'Anna Lee',     email:'anna.l@company.com',   role:'Viewer', status:'active',   joined:'Mar 19, 2025' },
  { id:'USR-004', name:'James Rivera', email:'james.r@company.com',  role:'Editor', status:'inactive', joined:'Apr 08, 2025' },
  { id:'USR-005', name:'Priya Mehta',  email:'priya.m@company.com',  role:'Admin',  status:'active',   joined:'Apr 22, 2025' },
  { id:'USR-006', name:'Lucas Gomes',  email:'lucas.g@company.com',  role:'Viewer', status:'pending',  joined:'May 11, 2025' },
  { id:'USR-007', name:'Yuki Tanaka',  email:'yuki.t@company.com',   role:'Editor', status:'active',   joined:'May 30, 2025' },
];

const roleChip: Record<string,string> = { Admin:'dark', Editor:'default', Viewer:'default' };
const statusChip: Record<string,string> = { active:'success', inactive:'danger', pending:'warning' };

export default function UsersFeature() {
  const {} = useUsers();

  return (
    <>
      <Header
        title="Users"
        subtitle="Manage team members, roles, and access."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Users' }]}
        actions={<button className="btn btn-primary btn-sm">+ Invite User</button>}
      />
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[{label:'Total',value:'1,284'},{label:'Active',value:'1,178'},{label:'Inactive',value:'82'},{label:'Pending',value:'24'}].map(s=>(
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-title">All Users</div>
          <input type="text" placeholder="Search…" style={{ border:'1px solid var(--color-border)',borderRadius:'var(--radius-md)',padding:'5px 10px',fontSize:'0.82rem',background:'var(--color-bg-secondary)',color:'var(--color-text-primary)',outline:'none' }} />
        </div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>User</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id}>
                  <td>
                    <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                      <div style={{ width:32,height:32,borderRadius:'50%',background:'var(--color-bg-tertiary)',border:'1px solid var(--color-border)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.7rem',fontWeight:700,color:'var(--color-text-secondary)',flexShrink:0 }}>
                        {u.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontSize:'0.875rem',fontWeight:500,color:'var(--color-text-primary)' }}>{u.name}</div>
                        <div style={{ fontSize:'0.75rem',color:'var(--color-text-muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><Chip variant={roleChip[u.role]}>{u.role}</Chip></td>
                  <td><Chip variant={statusChip[u.status]}>{u.status}</Chip></td>
                  <td style={{ fontSize:'0.82rem' }}>{u.joined}</td>
                  <td><button className="btn btn-ghost btn-sm">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding:'12px 20px',borderTop:'1px solid var(--color-border)',display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:'0.8rem',color:'var(--color-text-muted)' }}>
          <span>Showing 7 of 1,284 users</span>
          <div style={{ display:'flex',gap:6 }}>
            <button className="btn btn-outline btn-sm">← Prev</button>
            <button className="btn btn-outline btn-sm">Next →</button>
          </div>
        </div>
      </div>
    </>
  );
}
