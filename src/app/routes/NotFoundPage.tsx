import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { buttonVariants } from '@/shared/components/ui/Button';
import { ROUTES } from '@/app/constants/routes.constants';
import { cn } from '@/shared/lib/cn';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-50 px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-100 text-ink-400">
        <Compass className="h-6 w-6" />
      </div>
      <div>
        <h1 className="font-display text-2xl font-medium text-ink-900">Page not found</h1>
        <p className="mt-1 text-sm text-ink-500">The page you're looking for doesn't exist.</p>
      </div>
      <Link to={ROUTES.DASHBOARD} className={cn(buttonVariants({ variant: 'primary' }))}>
        Back to dashboard
      </Link>
    </div>
  );
}
