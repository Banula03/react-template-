import Header from '../../components/Header';
import { useSettings } from '../../hooks/useSettings';

function Toggle({ on = false }: { on?: boolean }) {
  return (
    <div style={{ width:40,height:22,borderRadius:11,background:on?'var(--color-accent)':'var(--color-border-dark)',position:'relative',cursor:'pointer',flexShrink:0,transition:'background 0.2s' }}>
      <div style={{ position:'absolute',top:3,left:on?21:3,width:16,height:16,borderRadius:'50%',background:'#fff',transition:'left 0.2s',boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }} />
    </div>
  );
}

export default function SettingsFeature() {
  const {} = useSettings();

  return (
    <>
      <Header
        title="Settings"
        subtitle="Configure your workspace and application preferences."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Settings' }]}
        actions={<button className="btn btn-primary btn-sm">Save All</button>}
      />
      <div className="content-grid">
        <div className="card col-4" style={{ alignSelf:'start' }}>
          <div className="card-body" style={{ padding:8 }}>
            {[{ label:'⚙ General',active:true },{ label:'🔔 Notifications',active:false },{ label:'🔒 Privacy',active:false },{ label:'🌐 Integrations',active:false },{ label:'◇ Billing',active:false }].map(({ label,active })=>(
              <div key={label} style={{ padding:'9px 12px',borderRadius:'var(--radius-md)',fontSize:'0.875rem',fontWeight:active?600:400,background:active?'var(--color-bg-secondary)':'transparent',color:active?'var(--color-text-primary)':'var(--color-text-secondary)',cursor:'pointer' }}>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div style={{ gridColumn:'span 8',display:'flex',flexDirection:'column',gap:16 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">General</div></div>
            <div className="card-body" style={{ display:'flex',flexDirection:'column',gap:16 }}>
              {[{label:'Workspace Name',value:'My Company'},{label:'Support Email',value:'support@company.com'},{label:'Default Language',value:'English (US)'}].map(({label,value})=>(
                <div key={label} style={{ display:'flex',flexDirection:'column',gap:6 }}>
                  <label style={{ fontSize:'0.78rem',fontWeight:600,color:'var(--color-text-secondary)',textTransform:'uppercase',letterSpacing:'0.05em' }}>{label}</label>
                  <input defaultValue={value} style={{ border:'1px solid var(--color-border)',borderRadius:'var(--radius-md)',padding:'8px 12px',fontSize:'0.875rem',background:'var(--color-bg-secondary)',color:'var(--color-text-primary)',outline:'none',width:'100%',fontFamily:'inherit' }} />
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Notifications</div></div>
            <div className="card-body">
              {[{label:'Email Notifications',desc:'Daily digest and alerts',on:true},{label:'Push Notifications',desc:'Real-time browser events',on:false},{label:'Weekly Summary',desc:'Summary every Monday',on:true},{label:'Marketing Emails',desc:'Product updates',on:false}].map(({label,desc,on})=>(
                <div key={label} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid var(--color-border)' }}>
                  <div>
                    <div style={{ fontSize:'0.875rem',fontWeight:500,color:'var(--color-text-primary)' }}>{label}</div>
                    <div style={{ fontSize:'0.78rem',color:'var(--color-text-muted)',marginTop:2 }}>{desc}</div>
                  </div>
                  <Toggle on={on} />
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ borderColor:'#f0a8a8' }}>
            <div className="card-header" style={{ borderColor:'#f0a8a8',background:'#fff8f8' }}>
              <div className="card-title" style={{ color:'#8a1a1a' }}>Danger Zone</div>
            </div>
            <div className="card-body" style={{ display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                <div>
                  <div style={{ fontSize:'0.875rem',fontWeight:500 }}>Delete Workspace</div>
                  <div style={{ fontSize:'0.78rem',color:'var(--color-text-muted)' }}>This action cannot be undone.</div>
                </div>
                <button className="btn btn-sm" style={{ background:'#8a1a1a',color:'#fff' }}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
