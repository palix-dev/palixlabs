import { cn, formatDH, formatRelative } from '@/lib/utils';
import { Filter, Printer, Download } from 'lucide-react';

const orders = [
  { id: '#2847', customer: 'Youssef El Amrani', email: 'y.amrani@gmail.com', items: 1, total: 650, status: 'pending', date: Date.now() - 1000 * 60 * 15 },
  { id: '#2846', customer: 'Amine Khadir',      email: 'amine.k@outlook.com', items: 2, total: 840, status: 'shipped', date: Date.now() - 1000 * 60 * 60 * 2 },
  { id: '#2845', customer: 'Sara Benali',       email: 's.benali@gmail.com', items: 1, total: 290, status: 'processing', date: Date.now() - 1000 * 60 * 60 * 4 },
  { id: '#2844', customer: 'Mehdi Ouazzani',    email: 'mehdi.o@hotmail.com', items: 1, total: 2890, status: 'completed', date: Date.now() - 1000 * 60 * 60 * 6 },
  { id: '#2843', customer: 'Khalid Lahlou',     email: 'k.lahlou@gmail.com', items: 2, total: 1360, status: 'completed', date: Date.now() - 1000 * 60 * 60 * 24 },
  { id: '#2842', customer: 'Nadia Fassi',       email: 'n.fassi@yahoo.com', items: 3, total: 4210, status: 'completed', date: Date.now() - 1000 * 60 * 60 * 26 },
  { id: '#2841', customer: 'Othmane Rami',      email: 'o.rami@gmail.com', items: 1, total: 890, status: 'cancelled', date: Date.now() - 1000 * 60 * 60 * 30 },
];

const statusStyles: Record<string, string> = {
  pending: 'bg-accent-amber/10 text-accent-amber ring-1 ring-accent-amber/20',
  processing: 'bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20',
  shipped: 'bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/20',
  completed: 'bg-accent-green/10 text-accent-green ring-1 ring-accent-green/20',
  cancelled: 'bg-accent-red/10 text-accent-red ring-1 ring-accent-red/20',
};

const statusCounts = [
  { key: 'all', label: 'All', count: orders.length },
  { key: 'pending', label: 'Pending', count: 1 },
  { key: 'processing', label: 'Processing', count: 1 },
  { key: 'shipped', label: 'Shipped', count: 1 },
  { key: 'completed', label: 'Completed', count: 3 },
  { key: 'cancelled', label: 'Cancelled', count: 1 },
];

export function Orders() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
          <div className="mt-1 text-sm text-text-tertiary">
            27 orders today · 3 awaiting action
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary text-xs"><Printer size={13} /> Print</button>
          <button className="btn-secondary text-xs"><Download size={13} /> Export CSV</button>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex items-center gap-1 mb-4 p-1 bg-bg-surface border border-border rounded-lg w-fit">
        {statusCounts.map((s, i) => (
          <button
            key={s.key}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5',
              i === 0
                ? 'bg-bg-hover text-text'
                : 'text-text-secondary hover:text-text hover:bg-bg-hover/60',
            )}
          >
            {s.label}
            <span className="text-2xs text-text-tertiary font-mono">{s.count}</span>
          </button>
        ))}
        <div className="w-px h-5 bg-border mx-1" />
        <button className="btn-ghost text-xs h-8 px-2"><Filter size={13} /></button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-2xs text-text-tertiary uppercase tracking-wider border-b border-border">
                <th className="text-left font-medium px-5 py-3">Order</th>
                <th className="text-left font-medium px-5 py-3">Customer</th>
                <th className="text-right font-medium px-5 py-3">Items</th>
                <th className="text-right font-medium px-5 py-3">Total</th>
                <th className="text-left font-medium px-5 py-3">Date</th>
                <th className="text-right font-medium px-5 py-3 pr-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-border/60 hover:bg-bg-hover/50 transition-colors cursor-pointer">
                  <td className="px-5 py-3 font-mono text-xs text-text-secondary">{o.id}</td>
                  <td className="px-5 py-3">
                    <div className="text-xs text-text">{o.customer}</div>
                    <div className="text-2xs text-text-tertiary mt-0.5">{o.email}</div>
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-text-secondary">×{o.items}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-text font-medium">{formatDH(o.total)}</td>
                  <td className="px-5 py-3 text-xs text-text-tertiary">{formatRelative(o.date)}</td>
                  <td className="px-5 py-3 pr-6 text-right">
                    <span className={cn('badge capitalize', statusStyles[o.status])}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
