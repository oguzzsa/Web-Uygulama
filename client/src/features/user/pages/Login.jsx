import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { authAPI, authHelpers } from "../../../services/api";
import { useDarkMode } from "../../../shared/context/DarkModeContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode } = useDarkMode();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Where to redirect after login
  const from = location.state?.from || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("Login attempt with:", form.email);
      const response = await authAPI.login({
        email: form.email,
        password: form.password
      });

      console.log("Login response:", response);

      if (response.success) {
        // Save auth data
        authHelpers.saveAuth(response);
        
        // Kullanıcının kendi profiline yönlendir
        const user = response.data || response.user;
        if (user && user.username) {
          navigate(`/profile/${user.username}`, { replace: true });
        } else if (from) {
          navigate(from, { replace: true });
        } else {
          navigate("/posts", { replace: true });
        }
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Giriş başarısız");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-blue-50/70 to-indigo-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] bg-white dark:bg-slate-800"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link to="/" className="inline-block">
            <span className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500">
              DRVX
            </span>
          </Link>
          <p className="mt-3 dark:text-gray-400 text-gray-600 text-sm font-medium">
            Depth • Reflection • Version • eXpression
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-10 border border-white/30 dark:border-slate-700/50">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="dark:text-white text-gray-900 text-4xl md:text-3xl font-black mb-3 bg-gradient-to-r from-gray-900 via-orange-600 to-purple-600 dark:from-white dark:via-orange-400 dark:to-purple-400 bg-clip-text">
              Giriş Yap
            </h1>
            <p className="dark:text-gray-400 text-gray-600 text-lg">
              Hesabınıza giriş yaparak düşünce evriminize başlayın
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-5 rounded-2xl bg-rose-50/80 dark:bg-rose-900/30 border-2 border-rose-200/50 dark:border-rose-800/50 shadow-md">
              <div className="flex items-start gap-3">
                <span className="text-rose-500 mt-0.5 flex-shrink-0">⚠️</span>
                <p className="dark:text-rose-300 text-rose-800 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-semibold mb-3">
                E-posta Adresi
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-medium focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 hover:shadow-md hover:border-orange-400"
                placeholder="email@ornek.com"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-semibold mb-3">
                Şifre
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-medium focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 hover:shadow-md hover:border-orange-400"
                placeholder="••••••••"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transform transition-all duration-500 group ${
                loading
                  ? "bg-gray-400/50 dark:bg-slate-600/50 cursor-not-allowed"
                  : "bg-gradient-to-r from-orange-600 to-purple-600 dark:from-orange-500 dark:to-purple-500 hover:from-orange-700 hover:to-purple-700 dark:hover:from-orange-600 dark:hover:to-purple-600 hover:shadow-3xl hover:shadow-orange-500/25 hover:-translate-y-1 active:translate-y-0"
              } text-white flex items-center justify-center gap-2`}
            >
              {loading ? (
                <>
                  <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  Giriş Yapılıyor...
                </>
              ) : (
                <>
                  🚀 Giriş Yap
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200/50 dark:border-slate-700/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="dark:text-gray-500 text-gray-500 bg-white/70 dark:bg-slate-800/70 px-4 py-1 rounded-full font-medium">
                veya
              </span>
            </div>
          </div>

          {/* Register Link */}
          <div className="text-center pb-6">
            <p className="dark:text-gray-400 text-gray-600 mb-4">
              Yeni misiniz? Hemen katılın ve düşüncelerinizi paylaşmaya başlayın
            </p>
            <Link 
              to="/register" 
              className="w-full block bg-gradient-to-r from-emerald-500 to-green-600 dark:from-emerald-600 dark:to-green-700 hover:from-emerald-600 hover:to-green-700 dark:hover:from-emerald-700 dark:hover:to-green-800 text-white font-bold py-4 px-8 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-lg flex items-center justify-center gap-2 mx-auto max-w-sm"
            >
              ✨ Kayıt Ol
            </Link>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-10 pt-8 border-t border-gray-100/50 dark:border-slate-800/50">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 dark:text-gray-400 text-gray-600 hover:text-orange-600 dark:hover:text-orange-400 font-medium transition-colors duration-300 group"
          >
            ← Ana Sayfaya Dön
            <span className="group-hover:translate-x-1 transition-transform duration-300">🏠</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

