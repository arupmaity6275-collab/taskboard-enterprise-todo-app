import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckSquare } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { ROUTES } from '@/app/constants/routes.constants';
import { useAuth } from '../hooks/useAuth';
import { loginSchema, type LoginFormValues } from '../schemas/login.schema';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoggingIn, loginError } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'demo@taskboard.io', password: 'password123' },
  });

  async function onSubmit(values: LoginFormValues) {
    await login(values);
    navigate(ROUTES.DASHBOARD);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-sm rounded-card border border-ink-100 bg-white p-8 shadow-panel"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-signal/10 text-signal-dark">
            <CheckSquare className="h-5 w-5" />
          </div>
          <h1 className="font-display text-xl font-medium text-ink-900">Sign in to Taskboard</h1>
          <p className="mt-1 text-sm text-ink-500">Use the pre-filled demo account to explore.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          {loginError && (
            <p className="rounded-md bg-ember/5 px-3 py-2 text-sm text-ember">{loginError.message}</p>
          )}

          <Button type="submit" className="mt-2 w-full" isLoading={isLoggingIn}>
            Sign in
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
