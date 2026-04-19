import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/packages/${id}`);
        setPkg(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [id]);

  const handleCheckout = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Silakan login terlebih dahulu");
      navigate("/");
      return;
    }

    setIsProcessing(true);
    try {
      await axios.post("http://localhost:3000/transactions", {
        userId: user.id,
        packageId: pkg.id,
        name: pkg.name,
        price: pkg.price,
        date: new Date().toISOString(),
      });
      navigate("/succes");
    } catch (err) {
      console.error(err);
      alert("Gagal memproses pembayaran");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!pkg) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">Konfirmasi Pembayaran</h1>
        
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 bg-gray-50/50">
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Rincian Paket</h2>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{pkg.provider} &bull; {pkg.quota} GB Data</p>
              </div>
              <div className="bg-white px-3 py-1 rounded-full border border-gray-200 text-[10px] font-bold text-gray-500 uppercase">
                Aktif 30 Hari
              </div>
            </div>
          </div>

          <div className="p-8 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Harga Paket</span>
              <span className="text-gray-900 font-semibold">Rp {pkg.price.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Biaya Layanan</span>
              <span className="text-green-600 font-semibold uppercase tracking-wider text-[10px]">Gratis</span>
            </div>
            <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-gray-900 font-bold">Total Pembayaran</span>
              <span className="text-2xl font-black text-blue-600">Rp {pkg.price.toLocaleString("id-ID")}</span>
            </div>
          </div>

          <div className="p-8 bg-slate-900">
            <button
              disabled={isProcessing}
              className={`w-full py-5 rounded-2xl font-bold text-white shadow-xl transition-all active:scale-95 flex items-center justify-center space-x-2 ${
                isProcessing ? "bg-slate-700 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 shadow-blue-900/20"
              }`}
              onClick={handleCheckout}
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Memproses...</span>
                </>
              ) : (
                <span>Bayar Sekarang</span>
              )}
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest leading-relaxed">
              Dengan menekan tombol di atas, Anda setuju dengan Syarat & Ketentuan yang berlaku.
            </p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate(-1)}
          className="w-full mt-6 py-4 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors"
        >
          Batalkan Transaksi
        </button>
      </div>
    </div>
  );
}