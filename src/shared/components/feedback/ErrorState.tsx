import { AlertCircle } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'The request failed. Check your connection and try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ember/10 text-ember">
        <AlertCircle className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <p className="font-medium text-ink-800">{title}</p>
        <p className="max-w-sm text-sm text-ink-500">{description}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
