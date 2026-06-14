interface BreadcrumbItem { label: string; href?: string; }

interface HeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export default function Header({ title, subtitle, breadcrumbs, actions }: HeaderProps) {
  return (
    <div className="page-header">
      {breadcrumbs && (
        <nav className="breadcrumb">
          {breadcrumbs.map((c, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {i > 0 && <span className="breadcrumb-sep">/</span>}
              {c.href
                ? <a href={c.href} style={{ color: 'var(--color-text-muted)' }}>{c.label}</a>
                : <span className="breadcrumb-active">{c.label}</span>
              }
            </span>
          ))}
        </nav>
      )}
      <div className="page-header-row">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
            {title}
          </h1>
          {subtitle && <p style={{ marginTop: 4, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{subtitle}</p>}
        </div>
        {actions && <div className="page-header-actions">{actions}</div>}
      </div>
    </div>
  );
}
