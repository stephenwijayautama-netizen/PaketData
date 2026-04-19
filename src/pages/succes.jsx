import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-gray-100 p-12 text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">
          Pembayaran Berhasil! 🎉
        </h1>
        
        <p className="text-gray-500 mb-10 leading-relaxed">
          Terima kasih telah berlangganan. Paket internetmu sudah aktif dan siap digunakan.
        </p>

        <div className="space-y-4">
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 transition-all active:scale-95"
            onClick={() => navigate("/dashboard")}
          >
            Lihat Dashboard
          </button>
          
          <button
            className="w-full bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold py-4 rounded-2xl transition-all active:scale-95"
            onClick={() => navigate("/package")}
          >
            Beli Paket Lain
          </button>
        </div>

        <p className="text-[10px] text-gray-400 mt-10 uppercase tracking-widest font-bold">
          E-Package Mall Premium &bull; Transaksi Terenkripsi
        </p>
      </div>
    </div>
  );
}