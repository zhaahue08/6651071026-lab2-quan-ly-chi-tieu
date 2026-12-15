import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import data from '../data/data.json';
import { useApp } from '../AppContext';
import { formatCurrency } from '../utils';
import type { Expense } from '../types';

export default function DetailPage() {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useApp();
  const item = (data as Expense[]).find((i) => String(i.id) === id);
  useEffect(() => {
    if (item) document.title = `${item.title} – Chi tiêu`;
    return () => {
      document.title = 'Quản lý chi tiêu cá nhân';
    };
  }, [item]);
  if (!item) {
    return (
      <p>
        Không tìm thấy khoản chi. <Link className="underline" to="/">Về danh sách</Link>
      </p>
    );
  }
  const fav = favorites.includes(item.id);
  return (
    <article className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
      <Link to="/" className="text-sm underline">← Quay lại danh sách</Link>
      <h1 className="mt-3 text-2xl font-bold">{item.title}</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-300">{item.category} · {item.date}</p>
      <p className="mt-4 text-3xl font-bold text-primary-dark dark:text-emerald-400">{formatCurrency(item.amount)}</p>
      <p className="mt-4">{item.note}</p>
      <button
        type="button"
        onClick={() => toggleFavorite(item.id)}
        aria-pressed={fav}
        className="mt-6 rounded-full bg-primary-dark px-5 py-2 font-medium text-white"
      >
        {fav ? '❤️ Đã yêu thích' : '🤍 Thêm vào yêu thích'}
      </button>
    </article>
  );
}
