// src/config/navigation.ts
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navigation: NavSection[] = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', href: '/',          icon: '⊞' },
      { label: 'Analytics', href: '/analytics', icon: '↗' },
      { label: 'Reports',   href: '/reports',   icon: '◉' },
    ],
  },
  {
    title: 'Management',
    items: [
      { label: 'Users',    href: '/users',    icon: '◎', badge: 3 },
      { label: 'Projects', href: '/projects', icon: '◇' },
      { label: 'Tasks',    href: '/tasks',    icon: '☑' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { label: 'Profile',  href: '/profile',  icon: '◐' },
      { label: 'Settings', href: '/settings', icon: '⚙' },
    ],
  },
];
