import { NavLink } from 'react-router-dom';
import { navigation } from '../config/navigation';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon"><span>RT</span></div>
        <span className="sidebar-logo-text">ReactTemplate</span>
      </div>

      <nav className="sidebar-nav">
        {navigation.map((section) => (
          <div key={section.title}>
            <div className="sidebar-section-label">{section.title}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  `sidebar-nav-item${isActive ? ' active' : ''}`
                }
                title={collapsed ? item.label : undefined}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {item.badge && !collapsed && (
                  <span style={{
                    marginLeft: 'auto', background: '#fff', color: '#0a0a0a',
                    fontSize: '0.65rem', fontWeight: 700, padding: '1px 6px', borderRadius: 999,
                  }}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-toggle-btn" onClick={onToggle}>
          <span style={{ fontSize: 14 }}>{collapsed ? '→' : '←'}</span>
          <span className="nav-label" style={{ fontSize: '0.8rem' }}>Collapse</span>
        </button>
      </div>
    </aside>
  );
}
