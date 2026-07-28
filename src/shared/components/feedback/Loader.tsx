import { Loader2 } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

export function Loader({ label = 'Loading…', className }: { label?: string; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-2 py-12 text-ink-400', className)}>
      <Loader2 className="h-6 w-6 animate-spin text-signal" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
