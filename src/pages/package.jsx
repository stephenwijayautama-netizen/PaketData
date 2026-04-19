import { useEffect, useState } from "react";
import { packageService } from "../api/packageService";
import { useNavigate } from "react-router-dom";

// Reusable Components
import LoadingSpinner from "../components/common/LoadingSpinner";
import EmptyState from "../components/common/EmptyState";
import ErrorMessage from "../components/common/ErrorMessage";
import Button from "../components/common/Button";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters
  const [name, setName] = useState("");
  const [provider, setProvider] = useState("");
  const [quota, setQuota] = useState("");

  const navigate = useNavigate();

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await packageService.getAll();
      setPackages(data);
    } catch (err) {
      setError(err.message || "Gagal mengambil data paket");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const filteredPackages = packages.filter((item) => {
    if (name && !item.name.toLowerCase().includes(name.toLowerCase())) return false;
    if (provider && item.provider !== provider) return false;
    if (quota && item.quota < quota) return false;
    return true;
  });

  const getProviderStyle = (provider) => {
    const styles = {
      "Telkomsel": "bg-red-50 text-red-600 border-red-100",
      "XL": "bg-blue-50 text-blue-600 border-blue-100",
      "Indosat": "bg-yellow-50 text-yellow-600 border-yellow-100"
    };
    return styles[provider] || "bg-gray-50 text-gray-600 border-gray-100";
  };

  const handleResetFilters = () => {
    setName("");
    setProvider("");
    setQuota("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO SECTION */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 text-white pb-24 pt-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Pilih Paket Internet <span className="text-blue-200">Terbaikmu</span> 🚀
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto opacity-90">
            Temukan berbagai pilihan paket data dari provider favoritmu dengan harga yang paling kompetitif.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-16">
        {/* FILTER BOX */}
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/20 mb-10 overflow-hidden relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative">
              <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block ml-1 tracking-widest">Cari Paket</label>
              <div className="relative group">
                <input
                  value={name}
                  placeholder="Contoh: Unlimited..."
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all text-gray-700 font-medium"
                  onChange={(e) => setName(e.target.value)}
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block ml-1 tracking-widest">Provider</label>
              <select
                value={provider}
                className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all text-gray-700 font-medium appearance-none cursor-pointer"
                onChange={(e) => setProvider(e.target.value)}
              >
                <option value="">Semua Provider</option>
                <option value="Telkomsel">Telkomsel</option>
                <option value="XL">XL</option>
                <option value="Indosat">Indosat</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block ml-1 tracking-widest">Min. Kuota (GB)</label>
              <input
                type="number"
                value={quota}
                placeholder="0"
                className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all text-gray-700 font-medium"
                onChange={(e) => setQuota(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* LOADING STATE - Reusable Component */}
        {loading ? (
          <div className="py-20 flex justify-center">
            <LoadingSpinner message="Sedang menyiapkan paket terbaik untukmu..." />
          </div>
        ) : error ? (
          /* ERROR STATE - Reusable Component */
          <div className="py-10">
            <ErrorMessage message={error} onRetry={fetchPackages} />
          </div>
        ) : filteredPackages.length === 0 ? (
          /* EMPTY STATE - Reusable Component */
          <div className="py-10">
            <EmptyState onReset={handleResetFilters} />
          </div>
        ) : (
          /* PACKAGE LIST */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
            {filteredPackages.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/packages/${item.id}`)}
                className="group bg-white p-7 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] border ${getProviderStyle(item.provider)}`}>
                      {item.provider}
                    </span>
                    <div className="bg-blue-50/50 p-2.5 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 text-blue-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </div>
                  </div>

                  <h2 className="text-2xl font-black text-slate-800 mb-5 group-hover:text-blue-600 transition-colors leading-tight">
                    {item.name}
                  </h2>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center text-slate-500">
                      <div className="bg-blue-50 p-2 rounded-lg mr-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium">Kuota Utama: <span className="font-bold text-slate-800 ml-1">{item.quota} GB</span></span>
                    </div>
                    <div className="flex items-center text-slate-500">
                      <div className="bg-orange-50 p-2 rounded-lg mr-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium">Masa Aktif: <span className="font-bold text-slate-800 ml-1">30 Hari</span></span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50 flex flex-col space-y-4">
                  <div className="flex items-end justify-between">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Harga Spesial</span>
                    <span className="text-3xl font-black text-blue-600 tracking-tight">
                      <span className="text-sm font-bold mr-1">Rp</span>
                      {Number(item.price).toLocaleString("id-ID")}
                    </span>
                  </div>
                  <Button variant="secondary" className="w-full py-5 text-lg" onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/packages/${item.id}`);
                  }}>
                    Pesan Sekarang
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}