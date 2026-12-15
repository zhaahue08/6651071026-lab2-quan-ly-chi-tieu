import { Link } from 'react-router-dom';
import { useApp } from '../AppContext';

export default function Header() {
  const { theme, toggleTheme } = useApp();
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-primary-dark dark:text-emerald-400">
          Chi tiêu của tôi
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          className="rounded-full border border-slate-300 px-3 py-1 text-lg dark:border-slate-600"
        >
          <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>
      </div>
    </header>
  );
}
