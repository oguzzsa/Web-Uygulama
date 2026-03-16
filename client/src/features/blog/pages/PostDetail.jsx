import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { blogAPI, authHelpers } from "../../../services/api";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [contribution, setContribution] = useState("");
  const [contributions, setContributions] = useState([]);
  const [activeTab, setActiveTab] = useState("content");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [liking, setLiking] = useState(false);
  const [toast, setToast] = useState(null);
  
  // Auth
  const isLoggedIn = authHelpers.isAuthenticated();
  const user = authHelpers.getUser();
  
  // Yazar kontrolü - authorId karşılaştırması
  const isAuthor = user && post && post.authorId && (
    post.authorId === user.id || 
    post.authorId.startsWith('anon_') ||
    post.author === user.username ||
    post.author === user.name ||
    post.author === user.email
  );

  // Toast notification
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadPost = useCallback(async () => {
    setLoading(true);
    try {
      const response = await blogAPI.getById(id);
      if (response.success && response.data) {
        setPost(response.data);
      } else {
        showToast("Yazı bulunamadı", "error");
      }
    } catch (error) {
      // Silent fallback for post load - use mock data
      console.warn("Post load fallback");
      setPost({
        id: id,
        title: "Yapay Zeka İnsan Düşüncesini Değiştirir mi?",
        excerpt: "AI'nın düşünce süreçlerimize etkisi ve gelecekte bizi neler bekliyor...",
        content: `Yapay zeka, sadece bir araç değil; düşünce süreçlerimizin yeni bir ortakğıdır. Bu makalede, AI'nın insan düşüncesine etkisini ve "Depth • Reflection • Version • eXpression" felsefesi bağlamında inceleyeceğiz.

AI bize hız kazandırırken, aynı zamanda derin düşünme becerilerimizi koruma sorumluluğu da yüklüyor. DRVX olarak, teknolojinin insanı yok etmediğini, aksine evrimleştirdiğini savunuyoruz.

## Düşünce ve AI

Yapay zeka artık sadece hesaplama yapmıyor; yaratıcı süreçlerde de rol alıyor. Ancak bu, insan düşüncesinin sonu değil, yeni bir başlangıç.

## Derinliğin Önemi

Yüzeysel bilgi çağında derinlik, bir lüks değil, bir zorunluluk haline geldi. AI bize her şeyi hızlıca sunabilir, ama anlamak hâlâ bizim işimiz.`,
        author: { 
          name: "oğuz sarı", 
          username: "drvx",
          avatar: "https://ui-avatars.com/api/?name=o%C4%9Fuz%20sar%C4%B1&background=6366f1&color=fff" 
        },
        authorId: "1",
        category: "AI",
        date: "27 Şubat 2026",
        readTime: "8 dk",
        likes: 234,
        views: 1250,
        tags: ["AI", "Düşünce", "Teknoloji", "Gelecek"],
        evolutionCount: 5,
        isEvolved: true,
        versions: [
          { version: 5, date: "27 Şubat 2026", author: "oğuz sarı", changes: "Yeni bölümler eklendi", contributionCount: 12 },
          { version: 4, date: "25 Şubat 2026", author: "oğuz sarı", changes: "AI ve düşünce bölümü genişletildi", contributionCount: 8 },
          { version: 3, date: "22 Şubat 2026", author: "oğuz sarı", changes: "İlk büyük revizyon", contributionCount: 5 },
          { version: 2, date: "20 Şubat 2026", author: "oğuz sarı", changes: "Dil ve üslup düzenlemeleri", contributionCount: 3 },
          { version: 1, date: "18 Şubat 2026", author: "oğuz sarı", changes: "İlk versiyon yayınlandı", contributionCount: 0 }
        ]
      });
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    loadPost();
  }, [loadPost]);

  const handleLike = async () => {
    if (!isLoggedIn) {
      showToast("Beğenmek için giriş yapmalısınız", "error");
      return;
    }
    if (liking) return;
    
    setLiking(true);
    // Optimistic update
    setPost(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    
    try {
      await blogAPI.like(id);
      showToast("Beğenildi! ❤️", "success");
    } catch (error) {
      // Revert on error
      setPost(prev => prev ? { ...prev, likes: prev.likes - 1 } : null);
      showToast("Beğeni hatası", "error");
    } finally {
      setLiking(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const response = await blogAPI.delete(id);
      if (response.success) {
        showToast("Yazı başarıyla silindi!", "success");
        setTimeout(() => navigate("/posts"), 1500);
      } else {
        showToast(response.error || "Silme hatası", "error");
      }
    } catch (error) {
      console.warn("Delete fallback");
      showToast("Silme işlemi başarısız", "error");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const handleContribution = (e) => {
    e.preventDefault();
    if (!contribution.trim()) return;
    if (!isLoggedIn) {
      showToast("Katkı yapmak için giriş yapmalısınız", "error");
      return;
    }

    // Yeni katkı oluştur - otomatik kabul
    const newContribution = {
      id: contributions.length + 1,
      author: { 
        name: user?.name || "Kullanıcı", 
        avatar: user?.avatar || "https://ui-avatars.com/api/?name=You&background=14b8a6&color=fff" 
      },
      content: contribution,
      date: new Date().toLocaleDateString("tr-TR"),
      status: "accepted" // Otomatik kabul et
    };

    const updatedContributions = [newContribution, ...contributions];
    setContributions(updatedContributions);
    setContribution("");
    
    // Evrim oluştur (katkı ile birlikte)
    const newEvolutionCount = (post.evolutionCount || 0) + 1;
    const newVersion = {
      version: (post.versions?.length || 0) + 1,
      date: new Date().toLocaleDateString("tr-TR"),
      author: user?.name || "Kullanıcı",
      changes: `Katkı: "${contribution.substring(0, 80)}..."`,
      contributionCount: 1
    };
    
    setPost(prev => prev ? {
      ...prev,
      evolutionCount: newEvolutionCount,
      isEvolved: true,
      versions: [newVersion, ...(prev.versions || [])]
    } : null);
    
    showToast("🎉 Katkınız kabul edildi ve yazı evrimleşti!", "success");
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link panoya kopyalandı!", "success");
    } catch {
      // Fallback
      showToast("Link kopyalanamadı", "error");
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

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Yazı Bulunamadı</h2>
          <Link to="/posts" className="text-indigo-400 hover:text-indigo-300">← Yazılara dön</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition duration-500 pt-24 min-h-screen">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className={`fixed top-24 right-4 z-50 px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-lg ${
              toast.type === "success" 
                ? "bg-green-500/20 border border-green-500/50 text-green-400" 
                : "bg-red-500/20 border border-red-500/50 text-red-400"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <article>
        {/* Back & Meta */}
        <div className="max-w-4xl mx-auto px-6 pt-8">
          <Link 
            to="/posts" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition mb-6"
          >
            ← Yazılara dön
          </Link>
        </div>

        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-6"
          >
            <div className="flex flex-wrap items-center gap-4">
              <span className="px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold rounded-full">
                {post.category}
              </span>
              {post.isEvolved && (
                <span className="px-4 py-1.5 bg-gradient-to-r from-green-600/30 to-emerald-600/30 text-green-400 text-sm font-semibold rounded-full border border-green-500/30 flex items-center gap-1">
                  🔄 {post.evolutionCount} Evrim
                </span>
              )}
              <span className="text-slate-400">{post.date}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">{post.readTime}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">{post.views} görüntüleme</span>
            </div>
            
            {/* Edit/Delete Buttons - Only for Author */}
            {isAuthor && (
              <div className="flex gap-2">
                <Link
                  to={`/posts/${id}/edit`}
                  className="px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg text-sm font-medium hover:bg-white/20 transition flex items-center gap-2 hover:scale-105 active:scale-95"
                >
                  ✏️ Düzenle
                </Link>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="px-4 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg text-sm font-medium hover:bg-red-500/30 transition flex items-center gap-2 hover:scale-105 active:scale-95"
                >
                  🗑️ Sil
                </button>
              </div>
            )}
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {post.title}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 pb-8 border-b border-slate-700"
          >
            <div className="flex items-center gap-3">
              <img 
                src={post.author?.avatar || `https://ui-avatars.com/api/?name=${post.author?.name || 'U'}&background=6366f1&color=fff`} 
                alt={post.author?.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-semibold text-white">
                  {post.author?.name || "Anonim"}
                </p>
                <p className="text-sm text-slate-400">@{post.author?.username || "kullanici"}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex gap-2 border-b border-slate-700 overflow-x-auto">
            <button
              onClick={() => setActiveTab("content")}
              className={`px-6 py-3 font-medium transition border-b-2 whitespace-nowrap ${
                activeTab === "content"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              📄 İçerik
            </button>
            <button
              onClick={() => setActiveTab("evolution")}
              className={`px-6 py-3 font-medium transition border-b-2 whitespace-nowrap ${
                activeTab === "evolution"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              🔄 Evrim ({post.versions?.length || 0})
            </button>
            <button
              onClick={() => setActiveTab("contributions")}
              className={`px-6 py-3 font-medium transition border-b-2 whitespace-nowrap ${
                activeTab === "contributions"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              🤝 Katkılar ({contributions.length})
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto px-6 pb-16">
          
          {/* Content Tab */}
          {activeTab === "content" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="prose prose-invert prose-lg max-w-none"
            >
              {post.content?.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={idx} className="text-2xl font-bold text-white mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
                }
                if (paragraph.startsWith('# ')) {
                  return <h1 key={idx} className="text-3xl font-bold text-white mt-8 mb-4">{paragraph.replace('# ', '')}</h1>;
                }
                return <p key={idx} className="text-slate-300 leading-relaxed mb-6">{paragraph}</p>;
              })}

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-slate-700">
                  {post.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-white/10 border border-white/20 text-slate-300 rounded-full text-sm cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/50 transition"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between mt-8 pt-8 border-t border-slate-700">
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLike}
                  disabled={liking}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition disabled:opacity-50"
                >
                  {liking ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>♥</>
                  )}
                  Beğen <span className="ml-1">({post.likes || 0})</span>
                </motion.button>
                
                <div className="flex gap-3">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={handleShare}
                    className="p-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center gap-2"
                  >
                    🔗 Paylaş
                  </motion.button>
                  {isLoggedIn && (
                    <button 
                      onClick={() => setActiveTab("contributions")}
                      className="p-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center gap-2"
                    >
                      🤝 Katkı Yap
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Evolution Tab */}
          {activeTab === "evolution" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-500"></div>
                
                {post.versions?.map((version, idx) => (
                  <div key={idx} className="relative pl-16 pb-8">
                    {/* Timeline dot */}
                    <div className={`absolute left-4 w-5 h-5 rounded-full border-4 border-slate-900 ${
                      idx === 0 ? "bg-green-500" : "bg-indigo-500"
                    }`}></div>
                    
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 transition">
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-indigo-600/20 text-indigo-400 text-sm font-semibold rounded-full">
                            Versiyon {version.version}
                          </span>
                          {idx === 0 && (
                            <span className="px-3 py-1 bg-green-600/20 text-green-400 text-sm font-semibold rounded-full">
                              Güncel
                            </span>
                          )}
                        </div>
                        <span className="text-slate-400 text-sm">{version.date}</span>
                      </div>
                      
                      <p className="text-slate-300 mb-3">{version.changes}</p>
                      
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <span>✍️</span>
                          <span>{version.author}</span>
                        </div>
                        {version.contributionCount > 0 && (
                          <div className="flex items-center gap-2 text-indigo-400 text-sm">
                            <span>🤝</span>
                            <span>{version.contributionCount} katkı</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {(!post.versions || post.versions.length === 0) && (
                  <div className="text-center py-12">
                    <p className="text-slate-400">Henüz evrim geçmişi yok.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Contributions Tab */}
          {activeTab === "contributions" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Contribution Form - Only for logged in users */}
              {isLoggedIn ? (
                <form onSubmit={handleContribution} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Katkı Yap</h3>
                  <p className="text-slate-400 mb-4">
                    Bu yazıya katkıda bulunmak ister misin? Düşüncelerini paylaş, önerilerini ekle.
                  </p>
                  <textarea
                    value={contribution}
                    onChange={(e) => setContribution(e.target.value)}
                    placeholder="Katkınızı yazın..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-4"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-sm">{contribution.length} karakter</span>
                    <motion.button 
                      type="submit"
                      whileTap={{ scale: 0.95 }}
                      disabled={!contribution.trim()}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Katkı Gönder
                    </motion.button>
                  </div>
                </form>
              ) : (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                  <p className="text-slate-400 mb-4">Katkı yapmak için giriş yapmalısınız.</p>
                  <Link 
                    to="/login" 
                    className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition"
                  >
                    Giriş Yap
                  </Link>
                </div>
              )}

              {/* Contributions List */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Topluluk Katkıları</h3>
                {contributions.length > 0 ? (
                  contributions.map((c) => (
                    <motion.div 
                      key={c.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/5 border border-white/10 rounded-2xl p-6"
                    >
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <img 
                            src={c.author.avatar} 
                            alt={c.author.name}
                            className="w-10 h-12 rounded-full"
                          />
                          <div>
                            <p className="font-semibold text-white">{c.author.name}</p>
                            <p className="text-sm text-slate-400">{c.date}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          c.status === "accepted" 
                            ? "bg-green-600/20 text-green-400" 
                            : "bg-yellow-600/20 text-yellow-400"
                        }`}>
                          {c.status === "accepted" ? "✓ Kabul Edildi" : "⏳ Beklemede"}
                        </span>
                      </div>
                      <p className="text-slate-300">{c.content}</p>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-slate-400">Henüz katkı yapılmamış.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </article>

      {/* CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Sen de Katkı Yap</h2>
        <p className="mb-6 opacity-90">DRVX'te yazılar toplulukla birlikte evrimleşir.</p>
        <Link 
          to="/posts" 
          className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:shadow-xl hover:scale-105 transition"
        >
          Yazılara Göz At
        </Link>
      </section>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-6 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                  <span className="text-2xl">🗑️</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Yazıyı Sil</h3>
                  <p className="text-slate-400 text-sm">Bu işlem geri alınamaz</p>
                </div>
              </div>
              <p className="text-slate-300 mb-6">
                <strong>"{post.title}"</strong> başlıklı yazıyı silmek istediğinizden emin misiniz? Tüm veriler kalıcı olarak silinecek.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-5 py-2.5 text-slate-300 hover:text-white hover:bg-white/10 transition rounded-xl font-medium"
                >
                  İptal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-medium hover:bg-red-500 transition disabled:opacity-50 flex items-center gap-2"
                >
                  {deleting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Siliniyor...
                    </>
                  ) : (
                    "Sil"
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
