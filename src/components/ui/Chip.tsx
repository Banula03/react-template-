import React from 'react';

export function Chip({ children, variant = 'default', className = '' }: { children: React.ReactNode, variant?: string, className?: string }) {
  return <span className={`chip chip-${variant} ${className}`}>{children}</span>;
}
