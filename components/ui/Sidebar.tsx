'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Palette,
  Shield,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Home,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
  disabled?: boolean;
  badge?: string;
}

const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: <Home size={20} />,
    href: '/',
  },
  {
    id: 'analyze',
    label: 'Analyze',
    icon: <BarChart3 size={20} />,
    href: '/analyze',
  },
  {
    id: 'design',
    label: 'Design Studio',
    icon: <Palette size={20} />,
    href: '/design',
    disabled: true,
    badge: 'Soon',
  },
  {
    id: 'protect',
    label: 'Contractor Shield',
    icon: <Shield size={20} />,
    href: '/protect',
    disabled: true,
    badge: 'Soon',
  },
];

const bottomNavItems: NavItem[] = [
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings size={20} />,
    href: '/settings',
    disabled: true,
  },
  {
    id: 'help',
    label: 'Help',
    icon: <HelpCircle size={20} />,
    href: '/help',
    disabled: true,
  },
];

interface SidebarProps {
  defaultCollapsed?: boolean;
}

export function Sidebar({ defaultCollapsed = false }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-white text-sm">
          V
        </div>
        {!collapsed && (
          <span className="text-lg font-semibold text-white">Verdict</span>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            item={item}
            collapsed={collapsed}
            active={isActive(item.href)}
            onClick={() => setMobileOpen(false)}
          />
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="px-3 py-4 border-t border-white/5 space-y-1">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.id}
            item={item}
            collapsed={collapsed}
            active={isActive(item.href)}
            onClick={() => setMobileOpen(false)}
          />
        ))}
      </div>

      {/* Collapse Toggle - Desktop only */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex items-center justify-center w-full py-3 border-t border-white/5 text-gray-500 hover:text-white transition-colors"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg glass"
      >
        <Menu size={20} className="text-white" />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`
          lg:hidden fixed inset-y-0 left-0 z-50 w-64
          bg-gray-950/95 backdrop-blur-xl border-r border-white/5
          transform transition-transform duration-300 ease-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          flex flex-col
        `}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white"
        >
          <X size={20} />
        </button>
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col fixed inset-y-0 left-0 z-30
          bg-gray-950/80 backdrop-blur-xl border-r border-white/5
          transition-all duration-300 ease-out
          ${collapsed ? 'w-16' : 'w-64'}
        `}
      >
        <SidebarContent />
      </aside>

      {/* Spacer for main content */}
      <div
        className={`hidden lg:block flex-shrink-0 transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      />
    </>
  );
}

interface NavLinkProps {
  item: NavItem;
  collapsed: boolean;
  active: boolean;
  onClick?: () => void;
}

function NavLink({ item, collapsed, active, onClick }: NavLinkProps) {
  const content = (
    <div
      className={`
        sidebar-item relative
        ${active ? 'active' : ''}
        ${item.disabled ? 'disabled' : ''}
      `}
    >
      <span className="flex-shrink-0">{item.icon}</span>
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-emerald-500/20 text-emerald-400">
              {item.badge}
            </span>
          )}
        </>
      )}
      {collapsed && item.badge && (
        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500" />
      )}
    </div>
  );

  if (item.disabled) {
    return <div onClick={onClick}>{content}</div>;
  }

  return (
    <Link href={item.href} onClick={onClick}>
      {content}
    </Link>
  );
}

export default Sidebar;
