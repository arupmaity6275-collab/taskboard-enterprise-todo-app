import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { cn } from '@/shared/lib/cn';

export interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  accent?: 'signal' | 'amber' | 'ember' | 'neutral';
  delay?: number;
}

const ACCENT_STYLES: Record<NonNullable<StatCardProps['accent']>, string> = {
  signal: 'bg-signal/10 text-signal-dark',
  amber: 'bg-amber/10 text-amber',
  ember: 'bg-ember/10 text-ember',
  neutral: 'bg-ink-100 text-ink-600',
};

export function StatCard({ label, value, icon: Icon, accent = 'neutral', delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay }}
    >
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-500">{label}</p>
          <div className={cn('flex h-8 w-8 items-center justify-center rounded-full', ACCENT_STYLES[accent])}>
            <Icon className="h-4 w-4" />
          </div>
        </div>
        <p className="mt-3 font-display text-3xl font-medium text-ink-900">{value}</p>
      </Card>
    </motion.div>
  );
}
