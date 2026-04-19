import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (!loggedUser) {
      navigate("/");
      return;
    }

    setUser(loggedUser);

    setIsLoading(true);
    axios.get("http://localhost:3000/transactions")
      .then((res) => {
        const data = res.data.filter(
          (trx) => String(trx.userId) === String(loggedUser.id)
        );
        setTransactions(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
      })
      .catch(() => console.log("Gagal ambil transaksi"))
      .finally(() => setIsLoading(false));
  }, [navigate]);

  const totalSpending = transactions.reduce((acc, curr) => acc + (curr.price || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* WELCOME SECTION */}
      <div className="bg-white border-b border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            Halo, {user?.name || user?.email?.split('@')[0]} 👋
          </h1>
          <p className="text-gray-500 mt-2">Senang melihatmu kembali. Berikut adalah aktivitas terbarumu.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8">
        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-5">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Transaksi</p>
              <h3 className="text-2xl font-black text-gray-900">{transactions.length}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-5">
            <div className="bg-green-50 p-4 rounded-2xl text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m17 5-5-3-5 3"/><path d="m17 19-5 3-5-3"/><path d="M2 12h20"/><path d="m5 7 3 5-3 5"/><path d="m19 7-3 5 3 5"/></svg>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Pengeluaran</p>
              <h3 className="text-2xl font-black text-gray-900">Rp {totalSpending.toLocaleString("id-ID")}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-5">
            <div className="bg-purple-50 p-4 rounded-2xl text-purple-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Paket Aktif</p>
              <h3 className="text-2xl font-black text-gray-900">{transactions.length > 0 ? "1 Paket" : "0 Paket"}</h3>
            </div>
          </div>
        </div>

        {/* RECENT TRANSACTIONS */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Riwayat Transaksi</h2>
            <Link 
              to="/package" 
              className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Lihat Semua Paket &rarr;
            </Link>
          </div>

          {isLoading ? (
            <div className="p-10 space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-gray-50 animate-pulse rounded-2xl"></div>
              ))}
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-20 text-center">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Belum ada transaksi</h3>
              <p className="text-gray-500 mt-2 max-w-xs mx-auto">Riwayat pembelian paket internetmu akan muncul di sini.</p>
              <Link
                to="/package"
                className="inline-block mt-8 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all hover:-translate-y-1"
              >
                Beli Paket Pertama
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest text-gray-400 font-black">
                    <th className="px-6 py-4">Nama Paket</th>
                    <th className="px-6 py-4">Tanggal</th>
                    <th className="px-6 py-4 text-right">Harga</th>
                    <th className="px-6 py-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {transactions.map((trx) => (
                    <tr key={trx.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-5">
                        <p className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{trx.name}</p>
                        <p className="text-xs text-gray-400">Order ID: #{trx.id.toString().slice(-6).toUpperCase()}</p>
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-500">
                        {new Date(trx.date).toLocaleDateString("id-ID", {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-6 py-5 text-right font-black text-gray-900">
                        Rp {trx.price?.toLocaleString("id-ID")}
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <span className="bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-100">
                            Berhasil
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}