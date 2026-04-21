import { Plus, Ticket, Calendar } from 'lucide-react';
import { cn, formatDH } from '@/lib/utils';

const coupons = [
  { code: 'GAMING20', type: 'percent', value: 20, used: 47, limit: 100, expires: '2025-12-31', status: 'active' },
  { code: 'WELCOME10', type: 'percent', value: 10, used: 312, limit: null, expires: null, status: 'active' },
  { code: 'SUMMER50', type: 'fixed', value: 50, used: 89, limit: 500, expires: '2025-09-30', status: 'active' },
  { code: 'BLACKFRIDAY', type: 'percent', value: 30, used: 0, limit: 1000, expires: '2025-11-29', status: 'scheduled' },
  { code: 'LOYALTY15', type: 'percent', value: 15, used: 156, limit: 200, expires: '2025-12-31', status: 'active' },
  { code: 'OLDPROMO', type: 'fixed', value: 100, used: 234, limit: 250, expires: '2025-03-01', status: 'expired' },
];

const statusStyles: Record<string, string> = {
  active: 'bg-accent-green/10 text-accent-green ring-1 ring-accent-green/20',
  scheduled: 'bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20',
  expired: 'bg-text-tertiary/10 text-text-tertiary ring-1 ring-text-tertiary/20',
};

export function Coupons() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Coupons</h1>
          <div className="mt-1 text-sm text-text-tertiary">4 active · 1 scheduled · 1 expired</div>
        </div>
        <button className="btn-primary text-xs"><Plus size={13} /> Create coupon</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((c) => {
          const pct = c.limit ? Math.round((c.used / c.limit) * 100) : 0;
          return (
            <div key={c.code} className="card p-5 card-hover">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center">
                    <Ticket size={16} className="text-brand-400" />
                  </div>
                  <div>
                    <div className="text-sm font-mono font-semibold tracking-wide">{c.code}</div>
                    <div className="text-2xs text-text-tertiary mt-0.5">
                      {c.type === 'percent' ? `${c.value}% off` : `${formatDH(c.value)} off`}
                    </div>
                  </div>
                </div>
                <span className={cn('badge capitalize', statusStyles[c.status])}>{c.status}</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-2xs">
                  <span className="text-text-tertiary">Usage</span>
                  <span className="font-mono text-text">
                    {c.used}{c.limit ? ` / ${c.limit}` : ''}
                  </span>
                </div>
                {c.limit && (
                  <div className="h-1 rounded-full bg-bg-hover overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-accent-cyan"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                )}
                {c.expires && (
                  <div className="flex items-center gap-1.5 text-2xs text-text-tertiary pt-2 border-t border-border/60 mt-3">
                    <Calendar size={11} />
                    Expires {c.expires}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
