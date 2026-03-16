import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { blogAPI } from "../../../services/api";
import { authHelpers } from "../../../services/api";

export default function AnonPostForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  
  // Always anonymous
  const [isAnonymous, setIsAnonymous] = useState(true);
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
    // Always anonymous for this form
    setIsAnonymous(true);
    
    const existingSession = localStorage.getItem('anon_session');
    if (existingSession && id) {
      setAnonSession(existingSession);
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
      // Use existing anon session, create if none
      let finalAuthorId = localStorage.getItem('anon_session');
      if (!finalAuthorId) {
        finalAuthorId = `anon_${Date.now()}`;
        localStorage.setItem('anon_session', finalAuthorId);
      }
      setAnonSession(finalAuthorId);
      
      const blogData = {
        ...formData,
        tags: formData.tags.split(",").map(t => t.trim()).filter(t => t),
        author: "Anonim Ziyaretçi",
        authorId: finalAuthorId,
        isAnonymous: true
      };

      let response;
      if (id) {
        response = await blogAPI.update(id, blogData);
      } else {
        response = await blogAPI.create(blogData);
      }

      if (response.success) {
        navigate("/anonimyazı", { state: { message: id ? "Anonim yazı güncellendi!" : "Anonim yazı paylaşıldı!" } });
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
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400">Anonim yazı yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition duration-500 pt-24 min-h-screen pb-16">
      {/* Hero Section */}
      <section className="py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-green-500/10 to-emerald-500/10" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto px-8"
        >
          <button
            onClick={() => navigate("/anonimyazı")}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition mb-8"
          >
            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50">
              ←
            </span>
            Anonim Yazılara Dön
          </button>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500">
              👤 Anonim Paylaş
            </span>
          </h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded-2xl text-lg font-semibold mb-8"
          >
            <span>🕶️</span>
            <span className="font-medium">Tamamen anonim - Hiçbir kayıt gerekmez</span>
          </motion.div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Düşüncelerini özgürce paylaş. Kimse seni göremez, sadece sen silip düzenleyebilirsin.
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

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-emerald-500/10 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-8 md:p-12 shadow-2xl shadow-emerald-500/20"
        >
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Title */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Başlık <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Anonim yazına başlık ver..."
                className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-emerald-500/30 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-slate-800/80 transition-all text-xl font-medium"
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
                  className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-emerald-500/30 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-slate-800/80 transition-all appearance-none cursor-pointer"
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
                  placeholder="Etiketler (virgülle ayır)"
                  className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-emerald-500/30 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-slate-800/80 transition-all"
                />
              </div>
            </div>

            {/* Image URL */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                Kapak Görseli (opsiyonel)
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-emerald-500/30 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-slate-800/80 transition-all"
              />
              {formData.image && (
                <div className="mt-6 relative rounded-2xl overflow-hidden h-64 border border-emerald-500/30 shadow-lg">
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
                placeholder="Anonim düşüncelerini buraya yaz..."
                rows={20}
                className="w-full px-6 py-5 rounded-2xl bg-slate-800/50 border border-emerald-500/30 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-slate-800/80 transition-all resize-none font-light text-base leading-relaxed"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 pt-8 border-t border-emerald-500/30">
          <button
            type="button"
            onClick={() => navigate("/anonimyazı")}
            className="px-8 py-4 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all rounded-xl font-medium"
          >
            İptal
          </button>
              <button
                type="submit"
                disabled={saving}
                className="px-12 py-4 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-3 text-lg"
              >
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Paylaşılıyor...
                  </>
                ) : (
                  <>
                    ✨ Paylaş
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

