import { useState } from 'react';
import { Search, Bell, Download } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

export function TopBar() {
  const { openCommandPalette, updateStatus, updateVersion, updateProgress } = useAppStore();
  const [notifCount] = useState(5);

  const handleInstall = async () => {
    if (updateStatus === 'downloaded' && window.palix) {
      await window.palix.updater.install();
    } else {
      toast('No update ready yet');
    }
  };

  return (
    <header className="h-14 shrink-0 border-b border-border bg-bg-elevated/80 backdrop-blur-xl flex items-center px-4 gap-3 drag-region">
      {/* Search trigger */}
      <button
        onClick={openCommandPalette}
        className="no-drag flex-1 max-w-xl flex items-center gap-2.5 h-9 px-3.5 rounded-lg
                   bg-bg-surface border border-border hover:border-border-strong
                   text-sm text-text-tertiary transition-colors group"
      >
        <Search size={15} className="group-hover:text-text-secondary transition-colors" />
        <span className="flex-1 text-left">Search products, orders, customers…</span>
        <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-2xs font-mono
                       bg-bg-hover border border-border rounded">
          <span>⌘</span>K
        </kbd>
      </button>

      <div className="flex-1" />

      {/* Update indicator */}
      {(updateStatus === 'downloading' || updateStatus === 'downloaded') && (
        <button
          onClick={handleInstall}
          className={cn(
            'no-drag flex items-center gap-2 px-3 h-9 rounded-lg text-xs font-medium transition-all',
            updateStatus === 'downloaded'
              ? 'bg-accent-green/10 text-accent-green border border-accent-green/20 hover:bg-accent-green/15'
              : 'bg-brand-500/10 text-brand-300 border border-brand-500/20',
          )}
        >
          <Download size={13} />
          {updateStatus === 'downloaded' ? (
            <span>Update {updateVersion} ready · restart</span>
          ) : (
            <span>Downloading {updateProgress}%</span>
          )}
        </button>
      )}

      {/* Notifications */}
      <button
        className="no-drag relative w-9 h-9 flex items-center justify-center rounded-lg
                   text-text-tertiary hover:text-text hover:bg-bg-hover transition-colors"
        title="Notifications"
      >
        <Bell size={16} />
        {notifCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 text-[10px] font-semibold
                         bg-accent-red text-white rounded-full flex items-center justify-center
                         ring-2 ring-bg-elevated">
            {notifCount}
          </span>
        )}
      </button>

      {/* User avatar */}
      <button
        className="no-drag flex items-center gap-2 pl-1 pr-3 py-1 rounded-lg
                   hover:bg-bg-hover transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-accent-pink
                       flex items-center justify-center text-2xs font-semibold text-white">
          SB
        </div>
        <span className="text-sm text-text-secondary hidden md:inline">Soulaiman</span>
      </button>
    </header>
  );
}
