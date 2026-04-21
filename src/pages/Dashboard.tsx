import { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { MoreHorizontal } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { formatDH, formatNumber, cn } from '@/lib/utils';

// ============================================================
// Mock data — wired to real API in Phase 2
// ============================================================
const dailySales = [
  { day: 'M', v: 1800 }, { day: 'T', v: 2400 }, { day: 'W', v: 1600 },
  { day: 'T', v: 2900 }, { day: 'F', v: 2200 }, { day: 'S', v: 3400 },
  { day: 'S', v: 2420 },
];

const salesSeries = [
  { date: 'Jun 04', v: 10200 }, { date: 'Jun 05', v: 11800 },
  { date: 'Jun 06', v: 14500 }, { date: 'Jun 07', v: 18700 },
  { date: 'Jun 08', v: 17200 }, { date: 'Jun 09', v: 15100 },
  { date: 'Jun 10', v: 16800 }, { date: 'Jun 11', v: 17400 },
  { date: 'Jun 12', v: 18100 }, { date: 'Jun 13', v: 17900 },
  { date: 'Jun 14', v: 18600 }, { date: 'Jun 15', v: 19200 },
  { date: 'Jun 16', v: 17800 },
];

const discountedSeries = [
  { date: 'Jun 04', v: 340 }, { date: 'Jun 05', v: 348 },
  { date: 'Jun 06', v: 338 }, { date: 'Jun 07', v: 346 },
  { date: 'Jun 08', v: 352 }, { date: 'Jun 09', v: 344 },
  { date: 'Jun 10', v: 336 }, { date: 'Jun 11', v: 340 },
  { date: 'Jun 12', v: 348 }, { date: 'Jun 13', v: 342 },
  { date: 'Jun 14', v: 355 }, { date: 'Jun 15', v: 358 },
  { date: 'Jun 16', v: 360 },
];

const earningsByCategory = [
  { name: 'Consoles', value: 7660, color: '#22D3EE' },
  { name: 'Games', value: 2820, color: '#EC4899' },
  { name: 'Accessories', value: 25257, color: '#A78BFA' },
];

const recentOrders = [
  { id: '#2847', customer: 'Youssef El Amrani', item: 'PS5 DualSense Controller', sku: 'PS5-DS-01', qty: 1, price: 650, total: 650, status: 'pending' },
  { id: '#2846', customer: 'Amine Khadir',      item: 'Xbox Wireless Headset',   sku: 'XB-WH-02', qty: 1, price: 420, total: 420, status: 'shipped' },
  { id: '#2845', customer: 'Sara Benali',       item: 'Logitech G502 Gaming Mouse', sku: 'LG-G502', qty: 1, price: 290, total: 290, status: 'processing' },
  { id: '#2844', customer: 'Mehdi Ouazzani',    item: 'Nintendo Switch OLED',    sku: 'NSW-OLED', qty: 1, price: 2890, total: 2890, status: 'completed' },
  { id: '#2843', customer: 'Khalid Lahlou',     item: 'Razer BlackWidow Keyboard', sku: 'RZ-BW-V4', qty: 2, price: 680, total: 1360, status: 'completed' },
];

const statusStyles: Record<string, string> = {
  pending: 'bg-accent-amber/10 text-accent-amber ring-1 ring-accent-amber/20',
  processing: 'bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20',
  shipped: 'bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/20',
  completed: 'bg-accent-green/10 text-accent-green ring-1 ring-accent-green/20',
};

// ============================================================
// Component
// ============================================================
export function Dashboard() {
  const totalEarnings = useMemo(
    () => earningsByCategory.reduce((s, c) => s + c.value, 0),
    [],
  );

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      {/* Page header */}
      <div className="flex items-end justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">eCommerce Dashboard</h1>
          <div className="mt-1 text-sm text-text-tertiary">
            <span className="text-text-secondary">Home</span>
            <span className="mx-2">·</span>
            <span>Dashboard</span>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <button className="btn-secondary text-xs">Last 7 days</button>
          <button className="btn-primary text-xs">Export report</button>
        </div>
      </div>

      {/* Top row: Earnings + Daily Sales + Sales this month */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Expected Earnings (donut) */}
        <div className="card p-5 lg:col-span-1">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-xs text-text-tertiary font-medium">Expected Earnings</div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-text-tertiary text-sm font-mono">dh</span>
                <span className="text-2xl font-semibold tracking-tight">
                  {formatNumber(totalEarnings)}
                </span>
                <span className="inline-flex items-center gap-0.5 text-2xs font-semibold px-1.5 py-0.5 rounded-md bg-accent-green/10 text-accent-green">
                  +2.2%
                </span>
              </div>
            </div>
            <button className="text-text-tertiary hover:text-text-secondary transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-5">
            <div className="relative w-[130px] h-[130px] shrink-0">
              <ResponsiveContainer>
                <PieChart>
                  <defs>
                    <linearGradient id="gradCyan" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </linearGradient>
                    <linearGradient id="gradPink" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F472B6" />
                      <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                    <linearGradient id="gradPurple" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#A78BFA" />
                      <stop offset="100%" stopColor="#7C3AFF" />
                    </linearGradient>
                  </defs>
                  <Pie
                    data={earningsByCategory}
                    innerRadius={42}
                    outerRadius={62}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill="url(#gradCyan)" />
                    <Cell fill="url(#gradPink)" />
                    <Cell fill="url(#gradPurple)" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {earningsByCategory.map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: c.color }}
                  />
                  <span className="text-xs text-text-secondary flex-1">{c.name}</span>
                  <span className="text-xs font-mono text-text font-medium">
                    {formatDH(c.value).replace(' dh', '')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Average Daily Sales (bar chart) */}
        <div className="card p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-xs text-text-tertiary font-medium">Average Daily Sales</div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-text-tertiary text-sm font-mono">dh</span>
                <span className="text-2xl font-semibold tracking-tight">2,420</span>
                <span className="inline-flex items-center gap-0.5 text-2xs font-semibold px-1.5 py-0.5 rounded-md bg-accent-green/10 text-accent-green">
                  +2.6%
                </span>
              </div>
            </div>
            <button className="text-text-tertiary hover:text-text-secondary transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>

          <div className="mt-4 h-[130px]">
            <ResponsiveContainer>
              <BarChart data={dailySales} barGap={6}>
                <defs>
                  <linearGradient id="barCyan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity={1} />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 10 }}
                  dy={6}
                />
                <YAxis hide />
                <Tooltip
                  cursor={{ fill: 'rgba(34, 211, 238, 0.05)' }}
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => [formatDH(v), 'Sales']}
                  labelFormatter={() => ''}
                />
                <Bar dataKey="v" fill="url(#barCyan)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales this month (area + line) */}
        <div className="card p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-xs text-text-tertiary font-medium">Sales this month</div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-text-tertiary text-sm font-mono">dh</span>
                <span className="text-2xl font-semibold tracking-tight">14,094</span>
                <span className="inline-flex items-center gap-0.5 text-2xs font-semibold px-1.5 py-0.5 rounded-md bg-accent-green/10 text-accent-green">
                  +4.6%
                </span>
              </div>
              <div className="mt-0.5 text-2xs text-text-tertiary">
                Another 48,346 dh to goal
              </div>
            </div>
            <button className="text-text-tertiary hover:text-text-secondary transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>

          <div className="mt-3 h-[110px] -mx-2">
            <ResponsiveContainer>
              <AreaChart data={salesSeries}>
                <defs>
                  <linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 9 }}
                  interval={2}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => [formatDH(v), 'Sales']}
                />
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#areaGreen)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#10B981', stroke: '#0A0E1A', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Second row: Orders, Customers, Discounted Sales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <StatCard
          label="Orders this month"
          value={formatNumber(1836)}
          delta={{ value: 2.2, positive: false }}
          sub="1,048 to goal · 62%"
        >
          <div className="h-1.5 rounded-full bg-bg-hover overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent-green to-accent-cyan"
              style={{ width: '62%' }}
            />
          </div>
        </StatCard>

        <StatCard
          label="New customers this month"
          value="6.3k"
          sub="Today's heroes"
        >
          <div className="flex items-center gap-2 mt-1">
            <div className="flex -space-x-2">
              {[
                'from-brand-500 to-accent-pink',
                'from-accent-cyan to-brand-500',
                'from-accent-pink to-accent-amber',
                'from-accent-green to-accent-cyan',
              ].map((g, i) => (
                <div
                  key={i}
                  className={cn(
                    'w-8 h-8 rounded-full ring-2 ring-bg-surface bg-gradient-to-br',
                    g,
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-text-tertiary ml-1 font-mono">+42</span>
          </div>
        </StatCard>

        <div className="card p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-xs text-text-tertiary font-medium">
                Discounted Product Sales
              </div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-text-tertiary text-sm font-mono">dh</span>
                <span className="text-2xl font-semibold tracking-tight">3,706</span>
                <span className="inline-flex items-center gap-0.5 text-2xs font-semibold px-1.5 py-0.5 rounded-md bg-accent-green/10 text-accent-green">
                  +2.8%
                </span>
              </div>
              <div className="mt-0.5 text-2xs text-text-tertiary">
                Total this month
              </div>
            </div>
            <button className="text-text-tertiary hover:text-text-secondary transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>
          <div className="mt-3 h-[70px] -mx-2">
            <ResponsiveContainer>
              <LineChart data={discountedSeries}>
                <XAxis dataKey="date" hide />
                <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => [formatDH(v), 'Discounted']}
                />
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#22D3EE', stroke: '#0A0E1A', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent orders table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <div className="text-sm font-semibold">Recent orders</div>
            <div className="text-2xs text-text-tertiary mt-0.5">
              Last {recentOrders.length} orders from all channels
            </div>
          </div>
          <button className="btn-ghost text-xs">View all →</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-2xs text-text-tertiary uppercase tracking-wider">
                <th className="text-left font-medium px-5 py-2.5">Order</th>
                <th className="text-left font-medium px-5 py-2.5">Item</th>
                <th className="text-right font-medium px-5 py-2.5">Qty</th>
                <th className="text-right font-medium px-5 py-2.5">Price</th>
                <th className="text-right font-medium px-5 py-2.5">Total</th>
                <th className="text-right font-medium px-5 py-2.5 pr-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o, i) => (
                <tr
                  key={o.id}
                  className={cn(
                    'border-t border-border/60 hover:bg-bg-hover/50 transition-colors',
                    i === recentOrders.length - 1 && 'border-b-0',
                  )}
                >
                  <td className="px-5 py-3">
                    <div className="font-mono text-xs text-text-secondary">{o.id}</div>
                    <div className="text-xs text-text mt-0.5">{o.customer}</div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="text-xs text-text">{o.item}</div>
                    <div className="text-2xs text-text-tertiary mt-0.5 font-mono">
                      SKU: {o.sku}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-text-secondary text-xs">
                    ×{o.qty}
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-text-secondary text-xs">
                    {formatDH(o.price)}
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-text font-medium text-xs">
                    {formatDH(o.total)}
                  </td>
                  <td className="px-5 py-3 pr-6 text-right">
                    <span
                      className={cn(
                        'badge capitalize',
                        statusStyles[o.status],
                      )}
                    >
                      {o.status}
                    </span>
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

const tooltipStyle = {
  background: '#141B2D',
  border: '1px solid #1E2744',
  borderRadius: '8px',
  fontSize: '11px',
  padding: '6px 10px',
  color: '#F5F7FB',
};
