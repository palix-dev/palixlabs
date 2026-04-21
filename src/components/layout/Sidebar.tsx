import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Ticket,
  BarChart3,
  Puzzle,
  Settings as SettingsIcon,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge?: number;
}

const mainNav: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/orders', label: 'Orders', icon: ShoppingBag, badge: 3 },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/coupons', label: 'Coupons', icon: Ticket },
];

const devflowNav: NavItem[] = [
  { to: '/plugins', label: 'My plugins', icon: Puzzle },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

export function Sidebar() {
  const { connected, latency } = useAppStore();

  return (
    <aside className="w-[220px] bg-bg-elevated border-r border-border flex flex-col shrink-0">
      {/* Logo + brand */}
      <div className="h-14 px-5 flex items-center gap-3 border-b border-border drag-region">
        <div className="relative no-drag">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 via-brand-400 to-accent-cyan flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Zap size={18} className="text-white" strokeWidth={2.5} fill="currentColor" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent-green ring-2 ring-bg-elevated" />
        </div>
        <div className="no-drag">
          <div className="text-[15px] font-semibold leading-tight tracking-tight">
            PalixLabs
          </div>
          <div className="text-2xs text-text-tertiary font-mono">v0.1.0</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 no-drag">
        <div className="text-2xs font-medium text-text-tertiary px-3 mb-2 uppercase tracking-wider">
          Manage listings
        </div>
        <div className="space-y-0.5">
          {mainNav.map((item) => (
            <SidebarLink key={item.to} {...item} />
          ))}
        </div>

        <div className="text-2xs font-medium text-text-tertiary px-3 mt-6 mb-2 uppercase tracking-wider">
          Extensions
        </div>
        <div className="space-y-0.5">
          {devflowNav.map((item) => (
            <SidebarLink key={item.to} {...item} />
          ))}
        </div>
      </nav>

      {/* Connection status footer */}
      <div className="p-3 border-t border-border no-drag">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-bg-surface">
          <div className="relative shrink-0">
            <div
              className={cn(
                'w-2 h-2 rounded-full',
                connected ? 'bg-accent-green' : 'bg-accent-red',
              )}
            />
            {connected && (
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-green animate-ping opacity-60" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-2xs text-text-secondary truncate">
              {connected ? 'Connected' : 'Disconnected'}
            </div>
            <div className="text-2xs text-text-tertiary font-mono">
              espacegamers.ma
            </div>
          </div>
          {connected && latency !== null && (
            <div className="text-2xs text-text-tertiary font-mono">
              {latency}ms
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function SidebarLink({ to, label, icon: Icon, badge }: NavItem) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20'
            : 'text-text-secondary hover:text-text hover:bg-bg-hover',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={17}
            className={cn(
              'shrink-0 transition-colors',
              isActive ? 'text-brand-400' : 'text-text-tertiary group-hover:text-text-secondary',
            )}
          />
          <span className="flex-1 truncate">{label}</span>
          {badge !== undefined && badge > 0 && (
            <span className="px-1.5 py-0.5 text-2xs font-semibold bg-accent-red/15 text-accent-red rounded-md">
              {badge}
            </span>
          )}
          {isActive && (
            <div className="w-1 h-1 rounded-full bg-brand-400 shadow-[0_0_8px_rgba(142,107,255,0.8)]" />
          )}
        </>
      )}
    </NavLink>
  );
}
