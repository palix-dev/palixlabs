import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  delta?: { value: number; positive: boolean };
  sub?: string;
  children?: React.ReactNode;
  className?: string;
}

export function StatCard({ label, value, delta, sub, children, className }: StatCardProps) {
  return (
    <div className={cn('card p-5 card-hover', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-xs text-text-tertiary font-medium">{label}</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div className="text-2xl font-semibold tracking-tight text-text">
              {value}
            </div>
            {delta && (
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-2xs font-semibold px-1.5 py-0.5 rounded-md',
                  delta.positive
                    ? 'bg-accent-green/10 text-accent-green'
                    : 'bg-accent-red/10 text-accent-red',
                )}
              >
                {delta.positive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {delta.positive ? '+' : ''}
                {delta.value}%
              </span>
            )}
          </div>
          {sub && <div className="mt-0.5 text-xs text-text-tertiary">{sub}</div>}
        </div>
      </div>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
