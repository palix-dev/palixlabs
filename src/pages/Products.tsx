import { Search, Plus, Filter, Upload, Download, Package } from 'lucide-react';
import { formatDH, cn } from '@/lib/utils';

const mockProducts = [
  { id: 1, name: 'PS5 DualSense Controller', sku: 'PS5-DS-01', price: 650, stock: 12, category: 'Accessories', status: 'published' },
  { id: 2, name: 'Xbox Wireless Headset', sku: 'XB-WH-02', price: 420, stock: 8, category: 'Audio', status: 'published' },
  { id: 3, name: 'Logitech G502 Hero Mouse', sku: 'LG-G502', price: 290, stock: 25, category: 'Peripherals', status: 'published' },
  { id: 4, name: 'Nintendo Switch OLED', sku: 'NSW-OLED', price: 2890, stock: 3, category: 'Consoles', status: 'published' },
  { id: 5, name: 'Razer BlackWidow V4 Pro', sku: 'RZ-BW-V4', price: 680, stock: 0, category: 'Peripherals', status: 'out-of-stock' },
  { id: 6, name: 'SteelSeries Arctis Nova 7', sku: 'SS-AN-07', price: 890, stock: 15, category: 'Audio', status: 'published' },
  { id: 7, name: 'Meta Quest 3 128GB', sku: 'MQ3-128', price: 4200, stock: 4, category: 'VR', status: 'published' },
  { id: 8, name: 'Asus ROG Ally Z1', sku: 'ROG-ALLY', price: 5800, stock: 2, category: 'Handheld', status: 'low-stock' },
];

const statusStyles: Record<string, string> = {
  published: 'bg-accent-green/10 text-accent-green ring-1 ring-accent-green/20',
  'out-of-stock': 'bg-accent-red/10 text-accent-red ring-1 ring-accent-red/20',
  'low-stock': 'bg-accent-amber/10 text-accent-amber ring-1 ring-accent-amber/20',
  draft: 'bg-text-tertiary/10 text-text-tertiary ring-1 ring-text-tertiary/20',
};

export function Products() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <div className="mt-1 text-sm text-text-tertiary">
            {mockProducts.length} products · 3 categories
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary text-xs"><Upload size={13} /> Import</button>
          <button className="btn-secondary text-xs"><Download size={13} /> Export</button>
          <button className="btn-primary text-xs"><Plus size={13} /> New product</button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="card p-3 mb-4 flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search by name, SKU, category..."
            className="input pl-9 h-9"
          />
        </div>
        <button className="btn-secondary text-xs h-9"><Filter size={13} /> All categories</button>
        <button className="btn-secondary text-xs h-9">All status</button>
        <button className="btn-secondary text-xs h-9">Price</button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-2xs text-text-tertiary uppercase tracking-wider border-b border-border">
                <th className="text-left font-medium px-5 py-3 w-8">
                  <input type="checkbox" className="rounded border-border bg-bg-elevated" />
                </th>
                <th className="text-left font-medium px-5 py-3">Product</th>
                <th className="text-left font-medium px-5 py-3">Category</th>
                <th className="text-right font-medium px-5 py-3">Price</th>
                <th className="text-right font-medium px-5 py-3">Stock</th>
                <th className="text-right font-medium px-5 py-3 pr-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.map((p) => (
                <tr key={p.id} className="border-t border-border/60 hover:bg-bg-hover/50 transition-colors">
                  <td className="px-5 py-3">
                    <input type="checkbox" className="rounded border-border bg-bg-elevated" />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-bg-hover flex items-center justify-center shrink-0">
                        <Package size={16} className="text-text-tertiary" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-text font-medium truncate">{p.name}</div>
                        <div className="text-2xs text-text-tertiary font-mono mt-0.5">SKU: {p.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs text-text-secondary">{p.category}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-text font-medium">
                    {formatDH(p.price)}
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-text-secondary">
                    {p.stock}
                  </td>
                  <td className="px-5 py-3 pr-6 text-right">
                    <span className={cn('badge', statusStyles[p.status])}>
                      {p.status.replace('-', ' ')}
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
