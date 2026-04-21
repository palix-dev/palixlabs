import { useEffect, useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Ticket,
  BarChart3,
  Puzzle,
  Settings,
  Plus,
  Search,
  ExternalLink,
  RefreshCcw,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  action: () => void;
  keywords?: string[];
  group: 'Navigate' | 'Create' | 'Actions';
  shortcut?: string[];
}

export function CommandPalette() {
  const navigate = useNavigate();
  const { commandPaletteOpen, closeCommandPalette } = useAppStore();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  const commands = useMemo<Command[]>(
    () => [
      { id: 'nav-dashboard', label: 'Go to Dashboard', icon: LayoutDashboard, action: () => navigate('/dashboard'), group: 'Navigate', keywords: ['home'] },
      { id: 'nav-products', label: 'Go to Products', icon: Package, action: () => navigate('/products'), group: 'Navigate' },
      { id: 'nav-orders', label: 'Go to Orders', icon: ShoppingBag, action: () => navigate('/orders'), group: 'Navigate' },
      { id: 'nav-customers', label: 'Go to Customers', icon: Users, action: () => navigate('/customers'), group: 'Navigate' },
      { id: 'nav-coupons', label: 'Go to Coupons', icon: Ticket, action: () => navigate('/coupons'), group: 'Navigate' },
      { id: 'nav-reports', label: 'Go to Reports', icon: BarChart3, action: () => navigate('/reports'), group: 'Navigate' },
      { id: 'nav-plugins', label: 'Go to My plugins', icon: Puzzle, action: () => navigate('/plugins'), group: 'Navigate' },
      { id: 'nav-settings', label: 'Go to Settings', icon: Settings, action: () => navigate('/settings'), group: 'Navigate' },

      { id: 'create-product', label: 'Add new product', icon: Plus, action: () => navigate('/products?new=1'), group: 'Create', keywords: ['add', 'new'] },
      { id: 'create-coupon', label: 'Create coupon', icon: Plus, action: () => navigate('/coupons?new=1'), group: 'Create' },

      { id: 'action-refresh', label: 'Refresh data', icon: RefreshCcw, action: () => window.location.reload(), group: 'Actions', shortcut: ['⌘', 'R'] },
      { id: 'action-site', label: 'Open site in browser', icon: ExternalLink, action: () => window.palix?.openExternal('https://espacegamers.ma'), group: 'Actions' },
    ],
    [navigate],
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q) ||
        c.keywords?.some((k) => k.toLowerCase().includes(q)),
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    const groups: Record<string, Command[]> = {};
    filtered.forEach((c) => {
      (groups[c.group] ||= []).push(c);
    });
    return groups;
  }, [filtered]);

  // Flat list for keyboard navigation
  const flatList = useMemo(
    () => Object.values(grouped).flat(),
    [grouped],
  );

  useEffect(() => {
    if (selected >= flatList.length) setSelected(0);
  }, [flatList.length, selected]);

  const runSelected = () => {
    const cmd = flatList[selected];
    if (cmd) {
      cmd.action();
      closeCommandPalette();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, flatList.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runSelected();
    } else if (e.key === 'Escape') {
      closeCommandPalette();
    }
  };

  if (!commandPaletteOpen) return null;

  let renderIndex = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] animate-fade-in"
      onClick={closeCommandPalette}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-xl mx-4 bg-bg-surface border border-border rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-4 h-14 border-b border-border">
          <Search size={18} className="text-text-tertiary shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-sm text-text placeholder:text-text-tertiary focus:outline-none"
          />
          <kbd className="text-2xs font-mono text-text-tertiary px-1.5 py-0.5 bg-bg-hover rounded border border-border">
            esc
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[420px] overflow-y-auto py-2">
          {flatList.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-text-tertiary">
              No commands match "{query}"
            </div>
          ) : (
            Object.entries(grouped).map(([group, items]) => (
              <div key={group} className="mb-2">
                <div className="px-4 pt-2 pb-1 text-2xs font-medium text-text-tertiary uppercase tracking-wider">
                  {group}
                </div>
                {items.map((cmd) => {
                  renderIndex++;
                  const isSelected = renderIndex === selected;
                  const thisIndex = renderIndex;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => {
                        cmd.action();
                        closeCommandPalette();
                      }}
                      onMouseEnter={() => setSelected(thisIndex)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                        isSelected
                          ? 'bg-brand-500/10 text-text'
                          : 'text-text-secondary hover:bg-bg-hover',
                      )}
                    >
                      <cmd.icon
                        size={15}
                        className={cn(
                          isSelected ? 'text-brand-400' : 'text-text-tertiary',
                        )}
                      />
                      <span className="flex-1 text-left">{cmd.label}</span>
                      {cmd.shortcut && (
                        <div className="flex gap-0.5">
                          {cmd.shortcut.map((k, i) => (
                            <kbd
                              key={i}
                              className="text-2xs font-mono text-text-tertiary px-1.5 py-0.5 bg-bg-hover rounded border border-border"
                            >
                              {k}
                            </kbd>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 h-10 bg-bg-elevated border-t border-border">
          <div className="flex items-center gap-3 text-2xs text-text-tertiary">
            <span className="flex items-center gap-1">
              <kbd className="font-mono px-1.5 py-0.5 bg-bg-hover rounded border border-border">↑↓</kbd>
              navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="font-mono px-1.5 py-0.5 bg-bg-hover rounded border border-border">⏎</kbd>
              select
            </span>
          </div>
          <div className="text-2xs text-text-tertiary font-mono">
            {flatList.length} results
          </div>
        </div>
      </div>
    </div>
  );
}
