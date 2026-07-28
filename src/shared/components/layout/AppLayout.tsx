import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { CheckSquare, LayoutDashboard, ListTodo, LogOut, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { themeToggled } from '@/shared/store/themeSlice';
import { ROUTES } from '@/app/constants/routes.constants';
import { cn } from '@/shared/lib/cn';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: ROUTES.TODOS, label: 'Todos', icon: ListTodo, end: false },
];

export function AppLayout() {
  const { user, logout } = useAuth();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate(ROUTES.LOGIN);
  }

  return (
    <div className="flex min-h-screen bg-ink-50">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-ink-100 bg-white p-4 md:flex">
        <div className="mb-6 flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-signal/10 text-signal-dark">
            <CheckSquare className="h-4 w-4" />
          </div>
          <span className="font-display text-lg font-medium text-ink-900">Taskboard</span>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-signal/10 text-signal-dark' : 'text-ink-600 hover:bg-ink-100',
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => dispatch(themeToggled())}
          className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-ink-600 hover:bg-ink-100"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-ink-100 bg-white px-6">
          <div className="flex items-center gap-2 md:hidden">
            <CheckSquare className="h-5 w-5 text-signal-dark" />
            <span className="font-display font-medium text-ink-900">Taskboard</span>
          </div>
          <div className="hidden md:block" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-800 text-xs font-medium text-white">
              {user?.avatarInitials ?? 'U'}
            </div>
            <div className="hidden text-sm sm:block">
              <p className="font-medium text-ink-800">{user?.name}</p>
              <p className="text-ink-400">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              aria-label="Log out"
              className="rounded-md p-2 text-ink-400 hover:bg-ink-100 hover:text-ember"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <motion.main
          key={typeof window !== 'undefined' ? window.location.pathname : 'main'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="flex-1 overflow-y-auto p-6"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}
