import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { TrendingUp, Download } from 'lucide-react';
import { formatDH, formatNumber, cn } from '@/lib/utils';

const revenue = [
  { m: 'Jan', v: 42000 }, { m: 'Feb', v: 48000 }, { m: 'Mar', v: 55000 },
  { m: 'Apr', v: 61000 }, { m: 'May', v: 58000 }, { m: 'Jun', v: 72000 },
  { m: 'Jul', v: 78000 }, { m: 'Aug', v: 85000 }, { m: 'Sep', v: 91000 },
  { m: 'Oct', v: 88000 }, { m: 'Nov', v: 95000 }, { m: 'Dec', v: 102000 },
];

const topProducts = [
  { name: 'PS5 Console', sales: 128 },
  { name: 'Xbox Series X', sales: 94 },
  { name: 'Nintendo Switch', sales: 82 },
  { name: 'Gaming Headset', sales: 76 },
  { name: 'Mechanical KB', sales: 58 },
];

const tooltipStyle = { background: '#141B2D', border: '1px solid #1E2744', borderRadius: '8px', fontSize: '11px', padding: '6px 10px', color: '#F5F7FB' };

export function Reports() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports & analytics</h1>
          <div className="mt-1 text-sm text-text-tertiary">Detailed insights across your store</div>
        </div>
        <button className="btn-secondary text-xs"><Download size={13} /> Export</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        {[
          { label: 'Total revenue', value: formatDH(875000), delta: 18.2 },
          { label: 'Orders', value: formatNumber(1234), delta: 12.5 },
          { label: 'Avg order value', value: formatDH(710), delta: 5.1 },
          { label: 'Conversion rate', value: '3.4%', delta: 0.6 },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <div className="text-xs text-text-tertiary">{s.label}</div>
            <div className="mt-1 text-xl font-semibold">{s.value}</div>
            <div className="mt-1 inline-flex items-center gap-0.5 text-2xs font-semibold text-accent-green">
              <TrendingUp size={10} /> +{s.delta}%
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <div className="text-sm font-semibold">Revenue — 12 months</div>
              <div className="text-2xs text-text-tertiary mt-0.5">Monthly recurring trend</div>
            </div>
          </div>
          <div className="h-[280px] -mx-2">
            <ResponsiveContainer>
              <AreaChart data={revenue}>
                <defs>
                  <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7C3AFF" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#7C3AFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2744" vertical={false} />
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 10 }} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [formatDH(v), 'Revenue']} />
                <Area type="monotone" dataKey="v" stroke="#7C3AFF" strokeWidth={2} fill="url(#revG)" activeDot={{ r: 5, fill: '#7C3AFF', stroke: '#0A0E1A', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <div className="text-sm font-semibold mb-4">Top 5 products</div>
          <div className="h-[280px] -mx-2">
            <ResponsiveContainer>
              <BarChart data={topProducts} layout="vertical" margin={{ left: 4 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} width={110} />
                <Tooltip cursor={{ fill: 'rgba(34, 211, 238, 0.05)' }} contentStyle={tooltipStyle} />
                <Bar dataKey="sales" fill="#22D3EE" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
