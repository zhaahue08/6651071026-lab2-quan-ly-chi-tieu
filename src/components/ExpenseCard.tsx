import { Link } from 'react-router-dom';
import { useApp } from '../AppContext';
import { formatCurrency, truncateText } from '../utils';
import type { Expense } from '../types';

export default function ExpenseCard({ item }: { item: Expense }) {
  const { favorites, toggleFavorite } = useApp();
  const fav = favorites.includes(item.id);
  return (
    <li className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100">
        {item.category}
      </span>
      <h2 className="mt-2 pr-10 font-semibold">
        <Link to={`/item/${item.id}`} className="hover:underline">{item.title}</Link>
      </h2>
      <p className="mt-1 text-lg font-bold text-primary-dark dark:text-emerald-400">{formatCurrency(item.amount)}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{truncateText(item.note, 60)}</p>
      <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{item.date}</p>
      <button
        type="button"
        onClick={() => toggleFavorite(item.id)}
        aria-pressed={fav}
        aria-label={fav ? `Bỏ yêu thích ${item.title}` : `Thêm ${item.title} vào yêu thích`}
        className="absolute right-3 top-3 text-2xl"
      >
        <span aria-hidden="true">{fav ? '❤️' : '🤍'}</span>
      </button>
    </li>
  );
}
