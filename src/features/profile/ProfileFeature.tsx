import Header from '../../components/Header';
import { useProfile } from '../../hooks/useProfile';

export default function ProfileFeature() {
  const {} = useProfile();

  return (
    <>
      <Header
        title="My Profile"
        subtitle="Manage your personal information and preferences."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Profile' }]}
        actions={<button className="btn btn-primary btn-sm">Save Changes</button>}
      />
      <div className="content-grid">
        <div className="card col-4" style={{ alignSelf:'start' }}>
          <div className="card-body" style={{ display:'flex',flexDirection:'column',alignItems:'center',gap:16,textAlign:'center' }}>
            <div style={{ width:80,height:80,borderRadius:'50%',background:'var(--color-accent)',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.8rem',fontWeight:700 }}>JD</div>
            <div>
              <div style={{ fontWeight:700,fontSize:'1rem',color:'var(--color-text-primary)' }}>John Doe</div>
              <div style={{ fontSize:'0.82rem',color:'var(--color-text-muted)' }}>Administrator</div>
            </div>
            <div style={{ width:'100%',borderTop:'1px solid var(--color-border)',paddingTop:16,display:'flex',flexDirection:'column',gap:10 }}>
              {[{label:'Member since',value:'Jan 2024'},{label:'Last login',value:'Today, 8:14am'},{label:'Timezone',value:'UTC+5:30'}].map(({label,value})=>(
                <div key={label} style={{ display:'flex',justifyContent:'space-between',fontSize:'0.82rem' }}>
                  <span style={{ color:'var(--color-text-muted)' }}>{label}</span>
                  <span style={{ color:'var(--color-text-primary)',fontWeight:500 }}>{value}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-outline btn-sm" style={{ width:'100%' }}>Change Photo</button>
          </div>
        </div>
        <div style={{ gridColumn:'span 8',display:'flex',flexDirection:'column',gap:16 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">Personal Information</div></div>
            <div className="card-body" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16 }}>
              {[{label:'First Name',value:'John'},{label:'Last Name',value:'Doe'},{label:'Email',value:'john.doe@company.com'},{label:'Phone',value:'+1 (555) 012-3456'},{label:'Job Title',value:'Administrator'},{label:'Department',value:'Engineering'}].map(({label,value})=>(
                <div key={label} style={{ display:'flex',flexDirection:'column',gap:6 }}>
                  <label style={{ fontSize:'0.78rem',fontWeight:600,color:'var(--color-text-secondary)',textTransform:'uppercase',letterSpacing:'0.05em' }}>{label}</label>
                  <input defaultValue={value} style={{ border:'1px solid var(--color-border)',borderRadius:'var(--radius-md)',padding:'8px 12px',fontSize:'0.875rem',background:'var(--color-bg-secondary)',color:'var(--color-text-primary)',outline:'none',width:'100%',fontFamily:'inherit' }} />
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Security</div></div>
            <div className="card-body" style={{ display:'flex',flexDirection:'column',gap:16 }}>
              {[{title:'Password',desc:'Last changed 3 months ago',btn:'Change Password',variant:'btn-outline'},{title:'Two-Factor Authentication',desc:'Not enabled',btn:'Enable 2FA',variant:'btn-primary'}].map(({title,desc,btn,variant})=>(
                <div key={title} style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                  <div>
                    <div style={{ fontSize:'0.875rem',fontWeight:500,color:'var(--color-text-primary)' }}>{title}</div>
                    <div style={{ fontSize:'0.78rem',color:'var(--color-text-muted)' }}>{desc}</div>
                  </div>
                  <button className={`btn ${variant} btn-sm`}>{btn}</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
