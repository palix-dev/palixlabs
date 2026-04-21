import { Search, Plus, Mail } from 'lucide-react';
import { formatDH, formatRelative } from '@/lib/utils';

const customers = [
  { id: 1, name: 'Youssef El Amrani', email: 'y.amrani@gmail.com', orders: 12, spent: 8450, joined: Date.now() - 1000 * 60 * 60 * 24 * 120, city: 'Casablanca' },
  { id: 2, name: 'Amine Khadir',      email: 'amine.k@outlook.com', orders: 8,  spent: 5200, joined: Date.now() - 1000 * 60 * 60 * 24 * 90,  city: 'Rabat' },
  { id: 3, name: 'Sara Benali',       email: 's.benali@gmail.com',  orders: 15, spent: 12400, joined: Date.now() - 1000 * 60 * 60 * 24 * 200, city: 'Marrakech' },
  { id: 4, name: 'Mehdi Ouazzani',    email: 'mehdi.o@hotmail.com', orders: 5,  spent: 3890, joined: Date.now() - 1000 * 60 * 60 * 24 * 45,  city: 'Tangier' },
  { id: 5, name: 'Khalid Lahlou',     email: 'k.lahlou@gmail.com',  orders: 20, spent: 18200, joined: Date.now() - 1000 * 60 * 60 * 24 * 320, city: 'Agadir' },
  { id: 6, name: 'Nadia Fassi',       email: 'n.fassi@yahoo.com',   orders: 9,  spent: 7100, joined: Date.now() - 1000 * 60 * 60 * 24 * 75,  city: 'Fez' },
];

export function Customers() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
          <div className="mt-1 text-sm text-text-tertiary">6.3k total customers · +42 this week</div>
        </div>
        <button className="btn-primary text-xs"><Plus size={13} /> Add customer</button>
      </div>

      <div className="card p-3 mb-4 flex items-center gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
          <input placeholder="Search by name, email, or city..." className="input pl-9 h-9" />
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-2xs text-text-tertiary uppercase tracking-wider border-b border-border">
              <th className="text-left font-medium px-5 py-3">Customer</th>
              <th className="text-left font-medium px-5 py-3">Location</th>
              <th className="text-right font-medium px-5 py-3">Orders</th>
              <th className="text-right font-medium px-5 py-3">Total spent</th>
              <th className="text-left font-medium px-5 py-3 pr-6">Joined</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => {
              const initials = c.name.split(' ').map((n) => n[0]).join('').slice(0, 2);
              return (
                <tr key={c.id} className="border-t border-border/60 hover:bg-bg-hover/50 transition-colors cursor-pointer">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-pink flex items-center justify-center text-2xs font-semibold text-white shrink-0">
                        {initials}
                      </div>
                      <div>
                        <div className="text-xs text-text font-medium">{c.name}</div>
                        <div className="text-2xs text-text-tertiary flex items-center gap-1 mt-0.5">
                          <Mail size={10} /> {c.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs text-text-secondary">{c.city}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-text-secondary">{c.orders}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-text font-medium">{formatDH(c.spent)}</td>
                  <td className="px-5 py-3 pr-6 text-xs text-text-tertiary">{formatRelative(c.joined)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
