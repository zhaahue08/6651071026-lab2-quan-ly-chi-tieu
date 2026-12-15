import { Link ,Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/item/:id" element={<DetailPage />} />
                  <Route
            path="*"
            element={
              <p>
                Không tìm thấy trang. <Link className="underline" to="/">Về trang chủ</Link>
              </p>
            }
          />
        </Routes>
      </main>
            <footer className="py-6 text-center text-sm text-slate-600 dark:text-slate-300">
        Hồ Gia Huệ – 6651071026 – LAB2
      </footer>
    </div>
  );
}
