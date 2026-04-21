import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { CommandPalette } from './components/CommandPalette';
import { Dashboard } from './pages/Dashboard';
import { Products } from './pages/Products';
import { Orders } from './pages/Orders';
import { Customers } from './pages/Customers';
import { Coupons } from './pages/Coupons';
import { Reports } from './pages/Reports';
import { Plugins } from './pages/Plugins';
import { Settings } from './pages/Settings';
import { useAppStore } from './store/useAppStore';
import toast from 'react-hot-toast';

export default function App() {
  const { toggleCommandPalette, setUpdateStatus, setUpdateVersion, setUpdateProgress } =
    useAppStore();

  // Global keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K → command palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleCommandPalette();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [toggleCommandPalette]);

  // Listen for auto-updater events from main process
  useEffect(() => {
    if (!window.palix) return;

    const offStatus = window.palix.updater.onStatus((status: any) => {
      if (status.state === 'available') {
        setUpdateStatus('downloading');
        setUpdateVersion(status.version);
        toast(`Update ${status.version} available — downloading...`, { icon: '⬇️' });
      } else if (status.state === 'downloaded') {
        setUpdateStatus('downloaded');
        setUpdateVersion(status.version);
        toast.success(`Update ${status.version} ready — restart to install`, {
          duration: 8000,
        });
      } else if (status.state === 'up-to-date') {
        setUpdateStatus('up-to-date');
      } else if (status.state === 'error') {
        setUpdateStatus('error');
      }
    });

    const offProgress = window.palix.updater.onProgress((progress: any) => {
      setUpdateProgress(progress.percent);
    });

    return () => {
      offStatus?.();
      offProgress?.();
    };
  }, [setUpdateStatus, setUpdateVersion, setUpdateProgress]);

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/plugins" element={<Plugins />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}
