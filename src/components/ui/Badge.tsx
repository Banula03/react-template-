import React from 'react';

export function Badge({ className = '', style }: { className?: string, style?: React.CSSProperties }) {
  return <span className={`badge ${className}`} style={style} />;
}
