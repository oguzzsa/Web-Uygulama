import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { blogAPI } from "../../../services/api";
import { authHelpers } from "../../../services/api";

export default function PostForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [anonSession, setAnonSession] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Düşünce",
    tags: "",
    image: ""
  });

  const categories = [
    "Düşünce",
    "Yapay Zeka",
    "Teknoloji",
    "Bilim",
    "Felsefe",
    "Psikoloji",
    "Sosyoloji",
    "Eğitim",
    "İş Dünyası",
    "Girişimcilik",
    "Sağlık",
    "Spor",
    "Sanat",
    "Edebiyat",
    "Müzik",
    "Sinema",
    "Tarih",
    "Coğrafya",
    "Politika",
    "Ekonomi",
    "Finans",
    "Hukuk",
    "Din",
    "Fizik",
    "Kimya",
    "Biyoloji",
    "Matematik",
    "Mühendislik",
    "Yazılım",
    "Donanım",
    "Veri Bilimi",
    "Siber Güvenlik",
    "Blockchain",
    "Kripto Para",
    "Mobil Uygulama",
    "Web Geliştirme",
    "Oyun Geliştirme",
    "Tasarım",
    "Mimarlık",
    "İç Mimarlık",
    "Moda",
    "Mutfak",
    "Seyahat",
    "Yaşam",
    "Doğa",
    "Hayvanlar",
    "Astronomy",
    "Uzay",
    "Çevre",
    "Sürdürülebilirlik",
    "Sosyal Medya",
    "Dijital Pazarlama",
    "SEO",
    "E-ticaret",
    "Kurumsal",
    "Kişisel Gelişim",
    "Motivasyon",
    "Zaman Yönetimi",
    "Üretkenlik",
    "Minimalizm",
    "Stoacılık",
    "Budizm",
    "Yoga",
    "Meditasyon",
    "Fıkra",
    "Komedi",
    "Haber",
    "Gündem",
    "Eleştiri",
    "Röportaj",
    "Bi̇yografi",
    "Deneme",
    "Makale",
    "Blog",
    "Forum",
    "Topluluk"
  ];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const anonMode = params.get('anonymous') === 'true';
    setIsAnonymous(anonMode);
    
    if (anonMode) {
      // Load existing anon_session if editing anon post
      const existingSession = localStorage.getItem('anon_session');
      if (existingSession && id) {
        setAnonSession(existingSession);
      }
    }
    
    if (id) {
      loadPost();
    }
  }, [id]);

  const loadPost = useCallback(async () => {
    try {
      const response = await blogAPI.getById(id);
      if (response.success && response.data) {
        const post = response.data;
        setFormData({
          title: post.title || "",
          content: post.content || "",
          category: post.category || "Düşünce",
          tags: post.tags ? post.tags.join(", ") : "",
          image: post.image || ""
        });
      }
    } catch (err) {
      setError("Yazı yüklenirken hata oluştu");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    // Validasyon
    if (!formData.title.trim()) {
      setError("Başlık zorunludur");
      return;
    }
    if (formData.title.trim().length < 5) {
      setError("Başlık en az 5 karakter olmalıdır");
      return;
    }
    if (!formData.content.trim()) {
      setError("İçerik zorunludur");
      return;
    }
    if (formData.content.trim().length < 20) {
      setError("İçerik en az 20 karakter olmalıdır");
      return;
    }

    setSaving(true);

    try {
      const user = authHelpers.getUser();
      let finalAuthorId;
      
      if (isAnonymous) {
        const sessionTimestamp = Date.now().toString();
        finalAuthorId = `anon_${sessionTimestamp}`;
        localStorage.setItem('anon_session', finalAuthorId);
        setAnonSession(finalAuthorId);
      } else {
        finalAuthorId = user?.id || "1";
      }
      
      const blogData = {
        ...formData,
        tags: formData.tags.split(",").map(t => t.trim()).filter(t => t),
        author: isAnonymous ? "Anonim Ziyaretçi" : (user?.name || user?.username || "Kullanıcı"),
        authorId: finalAuthorId
      };

      let response;
      if (id) {
        response = await blogAPI.update(id, blogData);
      } else {
        response = await blogAPI.create(blogData);
      }

      if (response.success) {
        // Başarılı - yazılar sayfasına yönlendir
        navigate("/posts", { state: { message: id ? "Yazı güncellendi!" : "Yazı yayınlandı!" } });
      } else {
        setError(response.error || "Bir hata oluştu");
      }
    } catch (err) {
      setError(err.message || "Bir hata oluştu");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400">Yazı yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition duration-500 pt-24 min-h-screen pb-16">
      {/* Hero Section */}
      <section className="py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-blue-500/10" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto px-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition mb-8"
          >
            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-indigo-500/50">
              ←
            </span>
            Geri dön
          </button>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400">
              {id ? "Yazıyı Düzenle" : (isAnonymous ? "Anonim Paylaş" : "Yeni Yazı Oluştur")}
            </span>
          </h1>
          {isAnonymous && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded-2xl text-sm font-medium mb-6"
            >
              <span>👤</span>
              <span>Anonim paylaşım modu - İsim gerekmez</span>
            </motion.div>
          )}
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            {id ? "Yazınızı güncelleyin ve paylaşılmaya hazır hale getirin" : "Düşüncelerinizi yazın, evrimleştirin ve toplulukla paylaşın"}
          </p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-500/20 border border-red-500/50 text-red-400 rounded-2xl"
          >
            {error}
          </motion.div>
        )}

        {/* Form Card - Modern Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl shadow-indigo-500/10"
        >
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Title */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Başlık <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Yazınıza bir başlık verin..."
                className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-slate-800/80 transition-all text-xl font-medium"
              />
            </div>

            {/* Category & Tags */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  Kategori
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-slate-800/80 transition-all appearance-none cursor-pointer"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat} className="bg-slate-800 text-white">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Etiketler
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="Etiketleri virgülle ayırın..."
                  className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-slate-800/80 transition-all"
                />
              </div>
            </div>

            {/* Image URL */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                Kapak Görseli
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Görsel URL'i girin (örn: https://...)"
                className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-slate-800/80 transition-all"
              />
              {formData.image && (
                <div className="mt-6 relative rounded-2xl overflow-hidden h-64 border border-white/20 shadow-lg">
                  <img 
                    src={formData.image} 
                    alt="Önizleme" 
                    className="w-full h-full object-cover"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                  <div className="absolute bottom-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-xl text-sm text-white">
                    Önizleme
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                İçerik <span className="text-red-400">*</span>
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Yazınızı buraya yazın..."
                rows={20}
                className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-slate-800/80 transition-all resize-none font-mono text-sm leading-relaxed"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 pt-8 border-t border-white/10">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-8 py-4 text-slate-400 hover:text-white hover:bg-white/5 transition-all rounded-xl font-medium"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-10 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-indigo-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-3"
              >
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Kaydediliyor...
                  </>
                ) : (
                  <>
                    {id ? "💾" : "✨"}
                    {id ? "Güncelle" : "Yayınla"}
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
