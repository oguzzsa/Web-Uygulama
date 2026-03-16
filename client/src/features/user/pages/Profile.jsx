import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { authAPI, authHelpers, blogAPI } from "../../../services/api";

export default function Profile() {
  const { username } = useParams();
  const [activeTab, setActiveTab] = useState("posts"); // posts, contributions, evolutions
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [userBlogs, setUserBlogs] = useState([]);

  useEffect(() => {
    // Mevcut kullanıcıyı kontrol et
    const userData = authHelpers.getUser();
    setCurrentUser(userData);
    
    // URL'deki username varsa o kullanıcının profilini göster
    // Yoksa mevcut kullanıcının profilini göster
    const targetUsername = username || userData?.username;
    
    if (targetUsername) {
      loadUserProfile(targetUsername, userData);
    } else {
      setLoading(false);
    }
  }, [username]);

  const loadUserProfile = async (targetUsername, storedUser) => {
    setLoading(true);
    try {
      // URL'deki kullanıcı mevcut kullanıcı mı?
      const isOwnProfile = storedUser && storedUser.username === targetUsername;
      
      if (isOwnProfile) {
        // Kendi profilimiz - API'den tam bilgi çek
        setUser(storedUser);
        
        // Kendi bloglarını API'den çek
        try {
          const blogsResponse = await blogAPI.getUserBlogs(storedUser.id);
          if (blogsResponse.success) {
            setUserBlogs(blogsResponse.data || []);
          }
        } catch (e) {
          console.error("Bloglar çekilirken hata:", e);
          setUserBlogs([]);
        }
      } else {
        // Başka kullanıcı profili - mock data ile göster (gerçek API backend'de yok)
        setUser({
          username: targetUsername,
          name: targetUsername.charAt(0).toUpperCase() + targetUsername.slice(1),
          avatar: `https://ui-avatars.com/api/?name=${targetUsername}&background=6366f1&color=fff`,
          bio: "Aktif blog yazarı ve DRV platformu üyesi.",
          createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000 * 12).toISOString(), // 1 yıl içinde rastgele
          location: "Türkiye",
          website: "https://drvx.com"
        });
        setUserBlogs([]);
      }
    } catch (e) {
      console.error("Profil yüklenirken hata:", e);
    } finally {
      setLoading(false);
    }
  };

  // Kullanıcı kendi profilinde mi?
  const isOwnProfile = currentUser && user && currentUser.username === user.username;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400">Profil yükleniyor...</p>
        </div>
      </div>
    );
  }

  // Kullanıcı bilgileri yoksa hata göster
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Kullanıcı Bulunamadı</h2>
          <Link to="/" className="text-indigo-400 hover:text-indigo-300">
            Anasayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  // Tarih formatla
  const formatDate = (dateString) => {
    if (!dateString) return "Tarih bilgisi yok";
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
  };

  // Blog yoksa mesaj göster
  const hasNoBlogs = userBlogs.length === 0;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition duration-500 pt-24 min-h-screen">

      {/* Profile Header */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8"
          >
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar */}
              <div className="flex flex-col items-center">
                <img 
                  src={user.avatar} 
                  alt={user.name || user.username}
                  className="w-32 h-32 rounded-full ring-4 ring-indigo-500/50"
                />
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-white mb-1">
                  {user.name || user.username}
                </h1>
                <p className="text-slate-400 mb-4">@{user.username}</p>
                <p className="text-slate-300 mb-6">
                  {user.bio || "Henüz bir bio eklenmemiş"}
                </p>

                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-400 mb-6">
                  {user.location && <span>📍 {user.location}</span>}
                  {user.website && <span>🌐 {user.website}</span>}
                  <span>📅 {formatDate(user.createdAt)} tarihinde katıldı</span>
                </div>

                {/* Stats */}
                <div className="flex justify-center md:justify-start gap-8">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{userBlogs.length}</p>
                    <p className="text-sm text-slate-400">Yazı</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">0</p>
                    <p className="text-sm text-slate-400">Katkı</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-400">0</p>
                    <p className="text-sm text-slate-400">Evrim</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">0</p>
                    <p className="text-sm text-slate-400">Takipçi</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">0</p>
                    <p className="text-sm text-slate-400">Takip</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-6 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2 border-b border-slate-700">
            <button
              onClick={() => setActiveTab("posts")}
              className={`px-6 py-3 font-medium transition border-b-2 ${
                activeTab === "posts"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              📝 Yazılar ({userBlogs.length})
            </button>
            <button
              onClick={() => setActiveTab("contributions")}
              className={`px-6 py-3 font-medium transition border-b-2 ${
                activeTab === "contributions"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              🤝 Katkılar (0)
            </button>
            <button
              onClick={() => setActiveTab("evolutions")}
              className={`px-6 py-3 font-medium transition border-b-2 ${
                activeTab === "evolutions"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              🔄 Evrimler (0)
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Posts Tab */}
          {activeTab === "posts" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {hasNoBlogs ? (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg mb-4">
                    {isOwnProfile ? "Henüz hiç yazı yazmamışsın." : "Bu kullanıcı henüz hiç yazı paylaşmamış."}
                  </p>
                  {isOwnProfile && (
                    <Link 
                      to="/posts/new" 
                      className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition"
                    >
                      ✨ İlk Yazını Yaz
                    </Link>
                  )}
                </div>
              ) : (
                userBlogs.map((post) => (
                  <Link 
                    key={post.id}
                    to={`/posts/${post.id}`}
                    className="block bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/50 transition"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-white mb-2">{post.title}</h3>
                        <p className="text-slate-400 mb-3">{post.excerpt}</p>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>👁️ {post.views || 0}</span>
                          <span>•</span>
                          <span>❤️ {post.likes || 0}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </motion.div>
          )}

          {/* Contributions Tab */}
          {activeTab === "contributions" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="text-center py-12">
                <p className="text-slate-400 text-lg">
                  Henüz hiç katkı yapılmamış.
                </p>
              </div>
            </motion.div>
          )}

          {/* Evolutions Tab */}
          {activeTab === "evolutions" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="text-center py-12">
                <p className="text-slate-400 text-lg">
                  Henüz hiç evrim yok.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA - Sadece kendi profilinde değilse göster */}
      {!isOwnProfile && (
        <section className="py-16 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Sen de Yazmaya Başla</h2>
          <p className="mb-6 opacity-90">DRVX'te düşüncelerini paylaş, toplulukla birlikte evrimleş.</p>
          <Link 
            to="/register" 
            className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:shadow-xl hover:scale-105 transition"
          >
            Üye Ol
          </Link>
        </section>
      )}

    </div>
  );
}
