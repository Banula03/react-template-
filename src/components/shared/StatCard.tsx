import { Symbol } from '../ui/Symbol';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'positive' | 'negative' | 'neutral';
  icon?: string;
  darkIcon?: boolean;
}

export function StatCard({ label, value, change, trend = 'neutral', icon, darkIcon }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value">{value}</div>
        </div>
        {icon && (
          <div className={`stat-card-icon${darkIcon ? ' dark' : ''}`}>
            <Symbol char={icon} />
          </div>
        )}
      </div>
      {change && <div className={`stat-change ${trend}`}>{change}</div>}
    </div>
  );
}
