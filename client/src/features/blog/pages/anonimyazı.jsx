import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { blogAPI } from '../../../services/api.js';

export default function Anonimyazı() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ show: false, post: null });
  const [deleting, setDeleting] = useState(false);
  const [anonSession, setAnonSession] = useState('');

  useEffect(() => {
    const session = localStorage.getItem('anon_session');
    if (session) {
      setAnonSession(session);
    } else {
      const newSession = `anon_${Date.now()}`;
      localStorage.setItem('anon_session', newSession);
      setAnonSession(newSession);
    }
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('tr-TR', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const fetchAnonPosts = useCallback(async () => {
    setLoadingPosts(true);
    try {
      const response = await blogAPI.getAnonPosts(anonSession);
      if (response.success && response.data) {
        setPosts(response.data.map(post => ({
          ...post,
          formattedDate: formatDate(post.date)
        })));
      }
    } catch (error) {
      console.warn('Anon posts unavailable:', error);
    } finally {
      setLoadingPosts(false);
    }
  }, [anonSession]);

  useEffect(() => {
    if (anonSession) {
      fetchAnonPosts();
    }
  }, [anonSession, fetchAnonPosts]);

  const handleDelete = async () => {
    if (!deleteModal.post) return;
    setDeleting(true);
    try {
      console.log('Attempting delete:', deleteModal.post.id, 'session:', anonSession, 'authorId:', deleteModal.post.authorId, 'isAnonymous:', deleteModal.post.isAnonymous);
      const response = await blogAPI.delete(deleteModal.post.id);
      if (response.success) {
        setPosts(prev => prev.filter(p => p.id !== deleteModal.post.id));
        setDeleteModal({ show: false, post: null });
      } else {
        console.error('API response:', response);
      }
    } catch (error) {
      console.error('Delete error details:', {
        id: deleteModal.post?.id,
        session: anonSession,
        authorId: deleteModal.post?.authorId,
        isAnonymous: deleteModal.post?.isAnonymous,
        error
      });
    } finally {
      setDeleting(false);
    }
  };

  if (loadingPosts && posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400">Anonim yazılar yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-16">
      <section className="text-center py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-green-500/20 to-emerald-500/20" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-4xl mx-auto px-6"
        >
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 mb-8 text-emerald-400 hover:text-emerald-300 transition"
          >
            ← Geri
          </button>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500">
              👤 Anonim Yazı
            </span>
          </h1>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 rounded-2xl text-lg font-semibold backdrop-blur-sm">
            <span>🕶️</span>
            <span>Tamamen anonim - Hiçbir kayıt gerekmez - Sadece sen görebilirsin</span>
          </div>
          <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto">
            Düşüncelerini özgürce paylaş. Kimse kim olduğunu bilemez.
          </p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <button
            onClick={() => navigate('/anonimyazı/new')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl font-semibold hover:shadow-xl hover:shadow-emerald-500/25 hover:scale-[1.02] transition-all duration-300 text-lg"
          >
            ✨ Yeni Anonim Yazı
          </button>
        </motion.div>

        <section>
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
              Senin Anonim Yazıların <span className="text-2xl text-emerald-300">({posts.length})</span>
            </h2>
            <div className="text-sm text-emerald-400 mb-6 flex items-center gap-2 bg-emerald-500/20 px-4 py-2 rounded-xl border border-emerald-500/50 max-w-max">
              <span>🔑 Oturum:</span> <code>{anonSession ? `${anonSession.slice(0,4)}...${anonSession.slice(-4)}` : 'Yükleniyor...'}</code>
              <button onClick={() => {localStorage.removeItem('anon_session'); window.location.reload();}} className="ml-4 px-3 py-1 bg-red-500/20 text-red-300 rounded-lg text-xs hover:bg-red-500/40 transition">Yeni Oturum</button>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchAnonPosts}
                disabled={loadingPosts}
                className="px-6 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/50 rounded-xl font-medium transition disabled:opacity-50 flex items-center gap-2"
              >
                {loadingPosts ? (
                  <>
                    <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                    Yenileniyor...
                  </>
                ) : (
                  '🔄 Yenile'
                )}
              </button>
            </div>
          </div>

          {posts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 bg-gradient-to-br from-emerald-500/5 to-green-500/5 rounded-3xl border-2 border-dashed border-emerald-500/30 p-12"
            >
              <div className="text-7xl mb-6 opacity-50">👤</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Henüz anonim yazın yok</h3>
              <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                Düşüncelerini özgürce paylaşmaya başlamak için yukarıdaki "Yeni Anonim Yazı" butonuna tıkla.
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 rounded-2xl text-lg font-semibold backdrop-blur-sm">
                <span>🕶️</span>
                <span>Kimse göremez, sadece sen yönetebilirsin</span>
              </div>
            </motion.div>
          ) : (
            <div className="grid gap-6">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-emerald-500/10 backdrop-blur-xl border border-emerald-500/40 rounded-3xl p-8 hover:border-emerald-400/60 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-green-500/5 group-hover:blur-sm transition-all duration-500" />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-3 pr-8">
                          {post.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed line-clamp-2 mb-6">
                          {post.excerpt || post.content.substring(0, 160) + '...'}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-3 text-sm text-emerald-400 font-medium">
                          <span>{post.formattedDate}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                          <span>❤️ {post.likes}</span>
                          <span>•</span>
                          <span>👁️ {post.views}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-emerald-500/30">
                      <span className="text-slate-500 text-sm font-medium">Anonim</span>
                      <div className="flex gap-2 ml-auto">
                        <button
                          onClick={() => navigate(`/posts/${post.id}/edit`)}
                          className="p-3 bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 rounded-2xl transition-all hover:scale-105 flex items-center gap-1 font-medium"
                          title="Düzenle"
                        >
                          <span>✏️</span>
                          <span className="hidden sm:inline">Düzenle</span>
                        </button>
                        <button
                          onClick={() => setDeleteModal({ show: true, post })}
                          className="p-3 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-2xl transition-all hover:scale-105 flex items-center gap-1 font-medium"
                          title="Sil"
                        >
                          <span>🗑️</span>
                          <span className="hidden sm:inline">Sil</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>

      <AnimatePresence>
        {deleteModal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
            onClick={() => setDeleteModal({ show: false, post: null })}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-emerald-500/50 rounded-3xl p-8 max-w-md w-full shadow-2xl shadow-emerald-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center border-2 border-red-500/30">
                  <span className="text-2xl">🗑️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Anonim Yazıyı Sil</h3>
                  <p className="text-slate-400 text-lg">Bu işlem geri alınamaz</p>
                </div>
              </div>
              <div className="mb-8 p-6 bg-red-500/10 border border-red-500/30 rounded-2xl">
                <p className="font-semibold text-white mb-2">"{deleteModal.post?.title}"</p>
                <p className="text-slate-300 text-sm">Bu anonim yazıyı tamamen sileceksiniz.</p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteModal({ show: false, post: null })}
                  className="flex-1 px-6 py-3 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-slate-600/50 rounded-2xl font-medium transition"
                >
                  İptal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-2xl font-semibold hover:from-red-700 hover:shadow-lg hover:shadow-red-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {deleting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Siliniyor...
                    </>
                  ) : (
                    'Evet, Sil'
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
