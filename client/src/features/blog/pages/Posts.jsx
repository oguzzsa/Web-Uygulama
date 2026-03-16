import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { blogAPI, authHelpers } from "../../../services/api";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("new");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [deleteModal, setDeleteModal] = useState({ show: false, post: null });
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const navigate = useNavigate();
  const isLoggedIn = authHelpers.isAuthenticated();
  const user = authHelpers.getUser();

  // Toast notification
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await blogAPI.getAll({ anon: 'false' });
      if (response.success && response.data) {
        // Transform data for frontend (no anon posts here)
        const transformedPosts = response.data.map(post => ({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            date: (post.date ? new Date(post.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : ""),
            originalDate: post.date,
            category: post.category,
            author: { 
              name: post.author, 
              username: post.author,
              avatar: post.image || "https://ui-avatars.com/api/?name=DRVX&background=6366f1&color=fff" 
            },
            authorId: post.authorId,
            readTime: post.readTime || "5 dk",
            likes: post.likes || 0,
            views: post.views || 0,
            tags: post.tags || [],
            image: post.image,
            isEvolved: post.isEvolved || false,
            evolutionCount: post.evolutionCount || 0
          }));
        setPosts(transformedPosts);
      }
    } catch (error) {
      console.warn("Posts load error - using cached");
      showToast("Yazılar yüklenirken hata oluştu", "error");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Check if logged-in user is author (no anon support here)
  const isAuthor = (post) => {
    if (!post || !post.authorId) return false;
    
    const user = authHelpers.getUser();
    
    // Regular user posts only
    if (user && post.authorId === user.id) return true;
    
    // Fallback checks
    if (user && (
      post.author === user.username ||
      post.author === user.name ||
      post.author === user.email
    )) return true;
    
    return false;
  };

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesSearch = !search || 
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      (post.excerpt || '').toLowerCase().includes(search.toLowerCase()) ||
      (post.tags || []).some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    
    const matchesCategory = !category || post.category === category;
    
    if (!matchesSearch || !matchesCategory) return false;

    if (filter === "popular") return (post.likes || 0) > 50;
    if (filter === "evolved") return post.isEvolved;
    return true;
  });

  // Sort posts
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (filter === "popular") return (b.likes || 0) - (a.likes || 0);
    if (filter === "evolved") return (b.evolutionCount || 0) - (a.evolutionCount || 0);
    return new Date(b.originalDate || 0) - new Date(a.originalDate || 0);
  });

  // Get unique categories
  const categories = [...new Set(posts.map(p => p.category).filter(Boolean))]; 

  const handleDelete = async () => {
    if (!deleteModal.post) return;
    
    setDeleting(true);
    try {
      const response = await blogAPI.delete(deleteModal.post.id);
      if (response.success) {
        showToast("Yazı başarıyla silindi!", "success");
        setPosts(prev => prev.filter(p => p.id !== deleteModal.post.id));
        setTimeout(() => setDeleteModal({ show: false, post: null }), 500);
      } else {
        showToast(response.error || "Silme hatası", "error");
      }
    } catch (error) {
      showToast("Silme işlemi başarısız", "error");
    } finally {
      setDeleting(false);
    }
  };

  const handleLike = async (postId, e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      showToast("Beğenmek için giriş yapmalısınız", "error");
      return;
    }
    
    // Optimistic update
    setPosts(prev => prev.map(p => 
      p.id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p
    ));
    
    try {
      await blogAPI.like(postId);
    } catch (error) {
      // Revert
      setPosts(prev => prev.map(p => 
        p.id === postId ? { ...p, likes: (p.likes || 0) - 1 } : p
      ));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400">Yazılar yükleniyor...</p>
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

      {/* HERO */}
      <section className="py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-blue-500/10" />
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-6xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            {/* Title Section */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400">
                  DRVX
                </span>
                <span className="ml-2 text-2xl md:text-3xl text-slate-400">Yazılar</span>
              </h1>
              <p className="text-slate-400 text-base">
                Düşüncelerinin evrimleştiği yerdir
              </p>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
to="/anonimyazı/new"
                className="block px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 flex items-center gap-2 w-fit"
              >
                <span>✨</span>
                <span className="text-sm">
                  Anonim Paylaş
                </span>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-2">Giriş Gerekmez</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SEARCH & FILTER BAR */}
      <section className="py-8 px-6 sticky top-16 z-40 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Yazı ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer"
            >
              <option value="" className="bg-slate-800">Tüm Kategoriler</option>
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-slate-800">{cat}</option>
              ))}
            </select>

            {/* Filters */}
            <div className="flex gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
              <button
                onClick={() => setFilter("new")}
                className={`px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
                  filter === "new"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-transparent border-0 text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                ✨ Yeni
              </button>
              <button
                onClick={() => setFilter("popular")}
                className={`px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
                  filter === "popular"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-transparent border-0 text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                🔥 Popüler
              </button>
              <button
                onClick={() => setFilter("evolved")}
                className={`px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
                  filter === "evolved"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-transparent border-0 text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                🔄 Evrimleşmiş
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* POSTS LIST */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        {sortedPosts.length > 0 ? (
          <div className="space-y-6">
            {sortedPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.1, 0.5) }}
              >
                <Link 
                  to={`/posts/${post.id}`}
                  className="block group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Image */}
                    {post.image && (
                      <div className="md:w-48 md:h-32 shrink-0">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      </div>
                    )}
                    
                    {/* Post Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3 flex-wrap">
                        <span className="px-3 py-1 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 text-indigo-400 text-xs font-semibold rounded-full border border-indigo-500/30">
                          {post.category}
                        </span>
                        {post.isEvolved && (
                          <span className="px-3 py-1 bg-gradient-to-r from-green-600/20 to-emerald-600/20 text-green-400 text-xs font-semibold rounded-full border border-green-500/30 flex items-center gap-1">
                            🔄 Evrimleşmiş
                          </span>
                        )}
                        <span className="text-slate-500 text-sm">{post.readTime || '5 dk'}</span>
                      </div>
                      
                      <h3 className="font-bold text-xl md:text-2xl text-white group-hover:text-indigo-400 transition-colors mb-3">
                        {post.title}
                      </h3>
                      <p className="text-slate-400 mb-4 leading-relaxed line-clamp-2">
                        {post.excerpt || (post.content ? post.content.substring(0, 150) + '...' : '')}
                      </p>
                      
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={post.author?.avatar || 'https://ui-avatars.com/api/?name=User&background=6366f1&color=fff'} 
                            alt={post.author?.name || 'Anonim'}
                            className="w-8 h-8 rounded-full"
                          />
                          <span className="text-slate-400 text-sm">{post.author?.name || 'Anonim'}</span>
                          <span className="text-slate-600 text-sm">•</span>
                          <span className="text-slate-500 text-sm">{post.date || 'Tarih yok'}</span>
                        </div>
                        
                        {/* Stats & Actions */}
                        <div className="flex items-center gap-4">
                          {/* Like Button */}
                          <motion.button 
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => handleLike(post.id, e)}
                            className="flex items-center gap-1 text-slate-400 hover:text-pink-500 transition"
                          >
                            <span>❤️</span>
                            <span className="font-semibold text-sm">{post.likes || 0}</span>
                          </motion.button>
                          
                          <div className="flex items-center gap-1 text-slate-400">
                            <span>👁️</span>
                            <span className="font-semibold text-sm">{post.views || 0}</span>
                          </div>
                          
                          {/* Author Actions - works for both logged-in and anon users */}
                          {isAuthor(post) && (
                            <div className="flex gap-2 ml-2 pl-4 border-l border-white/20">
                              <Link
                                to={`/posts/${post.id}/edit`}
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-white/10 rounded-lg transition"
                                title="Düzenle"
                              >
                                ✏️
                              </Link>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setDeleteModal({ show: true, post });
                                }}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-white/10 rounded-lg transition"
                                title="Sil"
                              >
                                🗑️
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-white mb-2">Hiç yazı bulunamadı</h3>
            <p className="text-slate-400 mb-6">
              {search || category ? "Arama kriterlerinizi değiştirmeyi deneyin" : "İlk yazıyı sen yaz!"}
            </p>
            {isLoggedIn && (
              <Link
                to="/posts/new"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-500 transition"
              >
                ✨ Yazı Yaz
              </Link>
            )}
          </div>
        )}
      </section>

      {/* STATS */}
      <section className="py-16 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">{posts.length}+</h3>
            <p className="text-indigo-200 mt-2">Yazı</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">14K+</h3>
            <p className="text-indigo-200 mt-2">Katkı</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">8.5K+</h3>
            <p className="text-indigo-200 mt-2">Düşünür</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">5.2K+</h3>
            <p className="text-indigo-200 mt-2">Evrimleşme</p>
          </div>
        </div>
      </section>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setDeleteModal({ show: false, post: null })}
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
                <strong>"{deleteModal.post?.title || 'Bilinmeyen'}</strong> başlıklı yazıyı silmek istediğinizden emin misiniz?
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setDeleteModal({ show: false, post: null })}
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
