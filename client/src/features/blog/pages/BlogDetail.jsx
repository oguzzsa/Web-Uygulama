import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, Link, useNavigate } from "react-router-dom";
import { blogAPI, authHelpers } from "../../../services/api";
import { useDarkMode } from "../../../shared/context/DarkModeContext";
import ContributionModal from "../components/ContributionModal";

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode } = useDarkMode();
  const [blog, setBlog] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [liked, setLiked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ show: false, blog: null });
  const [editContribution, setEditContribution] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await blogAPI.getById(id);
        if (response.success) {
          setBlog(response.data);
        } else {
          setError(response.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchContributions = async () => {
      try {
        const response = await blogAPI.getContributions(id);
        if (response.success) {
          setContributions(response.contributions);
        }
      } catch (err) {
        console.error("Contributions error:", err);
      }
    };

    if (id) {
      fetchBlog();
      fetchContributions();
    }
  }, [id]);

  const handleLike = async () => {
    if (liked) return;
    try {
      await blogAPI.like(id);
      setBlog(prev => ({ ...prev, likes: prev.likes + 1 }));
      setLiked(true);
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  const handleContributionAdded = (newContribution) => {
    setContributions(prev => [newContribution, ...prev]);
  };

  const handleContributionUpdated = (updatedContribution) => {
    setContributions(prev => prev.map(c => c.id === updatedContribution.id ? updatedContribution : c));
    setEditContribution(null);
  };

  const handleDeleteContribution = async (contributionId) => {
    if (!confirm('Bu katkıyı silmek istediğinize emin misiniz?')) return;
    
    try {
      await blogAPI.deleteContribution(contributionId);
      setContributions(prev => prev.filter(c => c.id !== contributionId));
    } catch (err) {
      alert('Silme hatası: ' + err.message);
    }
  };

  const handleEditContribution = (contribution) => {
    setEditContribution(contribution);
  };

  const handleDeleteBlog = async () => {
    if (!confirm(`"${blog.title}" blog yazısını silmek istediğinize emin misiniz?`)) return;
    try {
      const response = await blogAPI.delete(id);
      if (response.success) {
        alert('Blog başarıyla silindi!');
        navigate('/blogs');
      }
    } catch (err) {
      alert('Silme hatası: ' + err.message);
    }
  };

  const isOwner = (contributorId) => {
    const anonSession = localStorage.getItem('anon_session');
    const user = authHelpers.getUser();
    const userId = user?.id;
    
    return contributorId === anonSession || contributorId === userId;
  };

  const isBlogOwner = () => {
    return isOwner(blog.authorId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-orange-50/70 to-purple-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 flex items-center justify-center pt-24">
        <div className="w-20 h-20 border-4 border-orange-500/30 border-t-orange-500 rounded-full mx-auto mb-8 animate-spin shadow-2xl"></div>
        <h2 className="dark:text-gray-300 text-gray-700 text-2xl font-bold mb-2">Yazı yükleniyor</h2>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-orange-50/70 to-purple-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 flex items-center justify-center pt-24">
        <div className="text-center max-w-md p-12 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-2xl">
          <div className="text-8xl mb-6 animate-bounce">😿</div>
          <h2 className="dark:text-white text-gray-900 text-3xl font-black mb-4">{error || 'Yazı bulunamadı'}</h2>
          <Link to="/blogs" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-600 to-purple-600 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-1">
            📚 Tüm Bloglar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-orange-50/70 to-purple-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img src={blog.image || '/vite.svg'} alt={blog.title} className="w-full h-full object-cover brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/70" />
        <Link to="/blogs" className="absolute top-8 left-8 z-20 bg-white/90 backdrop-blur-xl px-6 py-3 rounded-2xl font-bold text-gray-900 shadow-xl hover:shadow-2xl">
          ← Bloglar
        </Link>
        {isBlogOwner() && (
          <div className="absolute top-8 right-8 z-20 flex gap-2">
            <motion.button
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 flex items-center gap-2 border-white/30 backdrop-blur-xl"
              onClick={() => navigate(`/blogs/${id}/edit`)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Düzenle"
            >
              ✏️ Düzenle
            </motion.button>
            <motion.button
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 flex items-center gap-2 border-white/30 backdrop-blur-xl"
              onClick={handleDeleteBlog}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Sil"
            >
              🗑️ Sil
            </motion.button>
          </div>
        )}
        <motion.button
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black py-4 px-8 rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 text-lg flex items-center gap-2 border-white/30 backdrop-blur-xl animate-pulse"
          onClick={() => setShowModal(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🧬 Katkı Yap
        </motion.button>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header Stats */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="flex items-center gap-6 p-8 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-3xl border border-white/30 dark:border-slate-700/50 shadow-2xl">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center text-white font-black text-xl shadow-2xl animate-pulse">
              {blog.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-2xl font-black dark:text-white text-gray-900">{blog.author}</h3>
              <p className="dark:text-gray-400 text-gray-600">
                📅 {new Date(blog.date).toLocaleDateString('tr-TR')} • ⏱️ {blog.readTime}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 p-8 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/10 dark:from-emerald-500/20 dark:to-emerald-500/20 rounded-3xl border border-emerald-200/50 dark:border-emerald-800/50 shadow-2xl backdrop-blur-xl">
            <div className="text-center group hover:scale-110 transition-all">
              <div className="text-3xl font-black mb-1 text-emerald-600 dark:text-emerald-400">
                {blog.views.toLocaleString()}
              </div>
              <div className="text-sm font-medium dark:text-gray-400 text-gray-600 uppercase tracking-wide">Görüntülenme</div>
              <span className="text-emerald-500 text-2xl block animate-pulse">👁️</span>
            </div>
            <div className="text-center group hover:scale-110 transition-all">
              <div className="text-3xl font-black mb-1 text-orange-600 dark:text-orange-400">
                {blog.likes.toLocaleString()}
              </div>
              <div className="text-sm font-medium dark:text-gray-400 text-gray-600 uppercase tracking-wide">Beğeni</div>
              <span className="text-orange-500 text-2xl block animate-bounce">❤️</span>
            </div>
            <div className="text-center group hover:scale-110 transition-all">
              <div className="text-3xl font-black mb-1 text-purple-600 dark:text-purple-400">
                {contributions.length}
              </div>
              <div className="text-sm font-medium dark:text-gray-400 text-gray-600 uppercase tracking-wide">Katkı</div>
              <span className="text-purple-500 text-2xl block animate-pulse">🧬</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black mb-12 text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-orange-600 to-purple-600 dark:from-white dark:via-orange-400 dark:to-purple-400 leading-tight"
        >
          {blog.title}
        </motion.h1>

        {/* Content */}
        <article className="prose prose-2xl max-w-none mb-24 dark:text-gray-200 text-gray-800">
          <div dangerouslySetInnerHTML={{ __html: blog.content }} />
        </article>

        {/* Contributions Timeline */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl flex items-center justify-center text-white font-bold text-2xl shadow-2xl">
              🧬
            </div>
            <div>
              <h2 className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                Evrim Zaman Çizelgesi
              </h2>
              <p className="dark:text-gray-400 text-gray-600 text-xl">
                {contributions.length} topluluk katkısı • Yazı hep evrilir
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {contributions.map((contribution) => {
              const isMyContribution = isOwner(contribution.contributorId);
              return (
                <motion.div 
                  key={contribution.id}
                  className="group flex gap-6 p-1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="flex flex-col items-center w-20 flex-shrink-0 pt-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold shadow-xl group-hover:scale-110 transition-transform">
                      {contribution.contributorName.charAt(0).toUpperCase()}
                    </div>
                    <div className="w-px h-32 bg-gradient-to-b from-emerald-400 to-teal-400 opacity-60" />
                  </div>

                  <div className="flex-1 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl border border-white/40 dark:border-slate-700/60 p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group-hover:bg-white/90 dark:group-hover:bg-slate-700/90">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-black text-2xl dark:text-white text-gray-900 leading-tight">
                        {contribution.title}
                      </h4>
                      {isMyContribution && (
                        <div className="flex gap-2 ml-4">
                          <motion.button 
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 bg-blue-500/80 hover:bg-blue-600 text-white rounded-xl shadow-lg"
                            onClick={() => handleEditContribution(contribution)}
                            title="Düzenle"
                          >
                            ✏️
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 bg-red-500/80 hover:bg-red-600 text-white rounded-xl shadow-lg"
                            onClick={() => handleDeleteContribution(contribution.id)}
                            title="Sil"
                          >
                            🗑️
                          </motion.button>
                        </div>
                      )}
                    </div>
                    <p className="dark:text-gray-300 text-gray-700 text-lg leading-relaxed mb-6">
                      {contribution.content}
                    </p>
                    <div className="flex items-center gap-4 text-sm dark:text-gray-500 text-gray-600 font-medium">
                      <span className="font-bold">{contribution.contributorName}</span>
                      <span>• {new Date(contribution.date).toLocaleString('tr-TR')}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
            {contributions.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-32 rounded-3xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 border-4 border-dashed border-emerald-300 dark:border-emerald-700"
              >
                <div className="text-8xl mb-8 animate-bounce">🧬</div>
                <h3 className="dark:text-white text-gray-900 text-4xl font-black mb-4">Henüz Katkı Yok!</h3>
                <p className="dark:text-gray-400 text-gray-600 text-xl max-w-2xl mx-auto mb-8">
                  Bu yazıyı ilk evrimleştiren sen ol! Yukarıdaki 🧬 butonu ile katkıda bulun.
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 justify-center py-16 bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-white/30 dark:border-slate-700/50">
          <motion.button 
            onClick={handleLike}
            disabled={liked}
            className="px-12 py-6 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-black text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 disabled:opacity-50 flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            ❤️ Beğen ({blog.likes})
          </motion.button>
          <motion.button 
            onClick={() => setShowModal(true)}
            className="px-12 py-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            🧬 Yeni Katkı
          </motion.button>
        </div>
      </div>

      <ContributionModal 
        isOpen={showModal || !!editContribution}
        onClose={() => {
          setShowModal(false);
          setEditContribution(null);
        }}
        blogId={id}
        contributionToEdit={editContribution}
        onContributionAdded={handleContributionAdded}
        onContributionUpdated={handleContributionUpdated}
      />
    </div>
  );
}
