import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authAPI, authHelpers } from "../../../services/api";
import { useDarkMode } from "../../../shared/context/DarkModeContext";

export default function Register() {
  const navigate = useNavigate();
  const { darkMode } = useDarkMode();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    name: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (form.password !== form.confirmPassword) {
      setError("Şifreler eşleşmiyor");
      return;
    }

    if (form.password.length < 6) {
      setError("Şifre en az 6 karakter olmalıdır");
      return;
    }

    if (form.username.length < 3) {
      setError("Kullanıcı adı en az 3 karakter olmalıdır");
      return;
    }

    setLoading(true);

    try {
      const response = await authAPI.register({
        username: form.username,
        email: form.email,
        password: form.password,
        name: form.name || form.username
      });

      if (response.success) {
        authHelpers.saveAuth(response);
        // Kullanıcının kendi profiline yönlendir
        const user = response.data || response.user;
        if (user && user.username) {
          navigate(`/profile/${user.username}`);
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      setError(err.message || "Kayıt başarısız");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-emerald-50/70 to-green-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden animate-pulse-slow">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] bg-gradient-to-r from-emerald-100/20 via-white/10 to-emerald-100/20 dark:from-slate-800/20 dark:via-slate-700/10 dark:to-slate-800/20 animate-float"></div>
      </div>

      <div className={`relative z-10 w-full max-w-lg transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100 animate-fadeInUp' : 'translate-y-20 opacity-0'}`}>
        {/* Logo */}
        <div className="text-center mb-12 animate-float-slow">
          <Link to="/" className="inline-block group">
            <span className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-600 dark:from-emerald-400 dark:via-green-400 dark:to-emerald-400 group-hover:scale-110 transition-all duration-500">
              DRVX
            </span>
          </Link>
          <p className="mt-3 dark:text-gray-400 text-gray-600 text-sm font-medium animate-pulse">
            Düşünce evriminize katılın
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/30 dark:border-slate-700/50">
          {/* Header */}
          <div className="text-center mb-12 animate-fadeIn">
            <h1 className="dark:text-white text-gray-900 text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-600 dark:from-emerald-400 dark:via-green-400 dark:to-emerald-400 bg-clip-text">
              Üye Ol
            </h1>
            <p className="dark:text-gray-300 text-gray-700 text-xl max-w-md mx-auto leading-relaxed">
              Özgür düşünce platformumuza katılın.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-10 p-6 rounded-2xl bg-rose-50/80 dark:bg-rose-900/30 border-2 border-rose-200/50 dark:border-rose-800/50 shadow-lg animate-slideInRight">
              <div className="flex items-start gap-4">
                <span className="text-rose-500 mt-1 flex-shrink-0 animate-bounce">⚠️</span>
                <p className="dark:text-rose-200 text-rose-800 font-semibold text-lg">{error}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-bold mb-3">
                Kullanıcı Adı *
              </label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 focus:scale-[1.02] transition-all duration-500 hover:shadow-xl hover:border-emerald-400 hover:scale-[1.01]"
                placeholder="@kullanici_adi"
                required
                minLength={3}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-bold mb-3">
                İsim (İsteğe bağlı)
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-medium focus:outline-none focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 focus:scale-[1.02] transition-all duration-500 hover:shadow-xl hover:border-emerald-400 hover:scale-[1.01]"
                placeholder="Gerçek adınız (isteğe bağlı)"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-bold mb-3">
                E-posta Adresi *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 focus:scale-[1.02] transition-all duration-500 hover:shadow-xl hover:border-emerald-400 hover:scale-[1.01]"
                placeholder="email@ornek.com"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-bold mb-3">
                Şifre *
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 focus:scale-[1.02] transition-all duration-500 hover:shadow-xl hover:border-emerald-400 hover:scale-[1.01]"
                placeholder="En az 6 karakter"
                required
                minLength={6}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block dark:text-gray-300 text-gray-900 text-sm font-bold mb-3">
                Şifre Tekrar *
              </label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 text-lg placeholder-gray-500 dark:placeholder-gray-400 font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 focus:scale-[1.02] transition-all duration-500 hover:shadow-xl hover:border-emerald-400 hover:scale-[1.01]"
                placeholder="Şifreyi tekrar girin"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-6 rounded-2xl font-black text-xl shadow-2xl transform transition-all duration-700 relative overflow-hidden group ${loading ? "bg-gray-400/50 dark:bg-slate-600/50 cursor-not-allowed" : "bg-gradient-to-r from-emerald-600 to-green-600 dark:from-emerald-500 dark:to-green-500 hover:from-emerald-700 hover:to-green-700 dark:hover:from-emerald-600 dark:hover:to-green-600 hover:shadow-3xl hover:shadow-emerald-500/50 hover:-translate-y-2 hover:scale-105 animate-pulse-slow"} text-white flex items-center justify-center gap-3`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r from-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ${loading ? '' : 'group-hover:animate-shimmer'}`}></div>
              <span className="relative z-10">
                {loading ? (
                  <>
                    <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    Kayıt Oluyor...
                  </>
                ) : (
                  <>
                    ✨ Hesap Oluştur
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10 animate-fadeIn">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200/50 dark:border-slate-700/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="dark:text-gray-500 text-gray-500 bg-white/70 dark:bg-slate-800/70 px-6 py-2 rounded-xl font-semibold">
                Zaten üyesin?
              </span>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center animate-bounce-slow">
            <Link 
              to="/login" 
              className="w-full block bg-gradient-to-r from-orange-600 to-purple-600 dark:from-orange-500 dark:to-purple-500 hover:from-orange-700 hover:to-purple-700 dark:hover:from-orange-600 dark:hover:to-purple-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-105 transition-all duration-500 text-lg flex items-center justify-center gap-2 mx-auto"
            >
              🚀 Giriş Yap
            </Link>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-12 pt-10 border-t border-gray-100/50 dark:border-slate-800/50 animate-fadeIn delay-500">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 dark:text-gray-400 text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 font-bold transition-all duration-300 group hover:scale-110"
          >
            ← Ana Sayfaya Dön
            <span className="group-hover:translate-x-1 transition-transform duration-300">🏠</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

