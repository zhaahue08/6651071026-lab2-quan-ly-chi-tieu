import { useEffect, useRef, useState } from 'react';
import data from '../data/data.json';
import ExpenseCard from '../components/ExpenseCard';
import { useApp } from '../AppContext';
import { formatCurrency } from '../utils';
import type { Expense } from '../types';

const PAGE_SIZE = 8;
const items = data as Expense[];

export default function ListPage() {
  const { favorites } = useApp();
  const [onlyFav, setOnlyFav] = useState(false);
  const [count, setCount] = useState(PAGE_SIZE);
  const sentinel = useRef<HTMLDivElement>(null);

  const filtered = onlyFav ? items.filter((i) => favorites.includes(i.id)) : items;
  const visible = filtered.slice(0, count);
  const hasMore = count < filtered.length;

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setCount((c) => c + PAGE_SIZE);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, count]);

  const choose = (fav: boolean) => {
    setOnlyFav(fav);
    setCount(PAGE_SIZE);
  };
  const tab = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium ${
      active ? 'bg-primary-dark text-white' : 'border border-slate-300 dark:border-slate-600'
    }`;

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button type="button" className={tab(!onlyFav)} aria-pressed={!onlyFav} onClick={() => choose(false)}>Tất cả</button>
          <button type="button" className={tab(onlyFav)} aria-pressed={onlyFav} onClick={() => choose(true)}>Yêu thích ({favorites.length})</button>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Đang hiển thị {visible.length}/{filtered.length} · Tổng: {formatCurrency(visible.reduce((s, i) => s + i.amount, 0))}
        </p>
      </div>
      {filtered.length === 0 && <p className="mt-6">Chưa có khoản chi yêu thích nào.</p>}
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((i) => <ExpenseCard key={i.id} item={i} />)}
      </ul>
      <div ref={sentinel} className="py-6 text-center text-sm text-slate-600 dark:text-slate-300">
        {hasMore ? 'Đang tải thêm…' : filtered.length > 0 ? 'Đã hiển thị hết' : ''}
      </div>
    </section>
  );
}
