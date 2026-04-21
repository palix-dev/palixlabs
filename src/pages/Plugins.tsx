import { Puzzle, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const plugins = [
  { id: 'whatsapp-checkout', name: 'PalixLabs WhatsApp Checkout', version: '1.4.2', status: 'active', description: 'One-tap WhatsApp order placement with auto-formatted cart.', bridgeCompatible: true },
  { id: 'price-alerts', name: 'PalixLabs Price Alerts', version: '1.1.0', status: 'active', description: 'Let customers subscribe to price drops on specific products.', bridgeCompatible: true },
  { id: 'bulk-editor', name: 'PalixLabs Bulk Product Editor', version: '2.0.1', status: 'active', description: 'Edit hundreds of products at once with spreadsheet UX.', bridgeCompatible: true },
  { id: 'invoice-pdf', name: 'PalixLabs Invoice PDF', version: '0.9.5', status: 'inactive', description: 'Generate beautiful invoices in Arabic, French & English.', bridgeCompatible: false },
];

const statusStyles: Record<string, string> = {
  active: 'bg-accent-green/10 text-accent-green ring-1 ring-accent-green/20',
  inactive: 'bg-text-tertiary/10 text-text-tertiary ring-1 ring-text-tertiary/20',
};

export function Plugins() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">My plugins</h1>
        <div className="mt-1 text-sm text-text-tertiary">
          PalixLabs plugins installed on espacegamers.ma — manage them here without opening the browser.
        </div>
      </div>

      <div className="card p-4 mb-4 bg-gradient-to-r from-brand-500/5 to-accent-cyan/5 border-brand-500/20">
        <div className="flex items-center gap-3">
          <Puzzle size={18} className="text-brand-400 shrink-0" />
          <div className="flex-1 text-xs text-text-secondary leading-relaxed">
            The <span className="font-mono text-text">PalixLabs Bridge</span> plugin must be installed
            on your WordPress site for these integrations to work. Once connected,
            PalixLabs detects and manages your plugins automatically.
          </div>
          <button className="btn-secondary text-xs shrink-0">
            <ExternalLink size={12} /> Install Bridge
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {plugins.map((p) => (
          <div key={p.id} className="card p-5 card-hover">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-cyan/20 flex items-center justify-center shrink-0">
                <Puzzle size={18} className="text-brand-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold">{p.name}</h3>
                  <span className="text-2xs font-mono text-text-tertiary">v{p.version}</span>
                  <span className={cn('badge capitalize', statusStyles[p.status])}>{p.status}</span>
                  {p.bridgeCompatible ? (
                    <span className="badge bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20 inline-flex items-center gap-1">
                      <CheckCircle2 size={10} /> Bridge ready
                    </span>
                  ) : (
                    <span className="badge bg-accent-amber/10 text-accent-amber ring-1 ring-accent-amber/20 inline-flex items-center gap-1">
                      <AlertCircle size={10} /> Update needed
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">{p.description}</p>
              </div>
              <button className="btn-secondary text-xs shrink-0">Open</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
