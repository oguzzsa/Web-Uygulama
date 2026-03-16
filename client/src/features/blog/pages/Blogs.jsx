import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { blogAPI } from "../../../services/api";
import { useDarkMode } from "../../../shared/context/DarkModeContext";

export default function BlogPage() {
  const { darkMode } = useDarkMode();
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await blogAPI.getAll();
        if (response.success && response.data) {
          setBlogs(response.data);
        }
      } catch (error) {
        console.error('Blogs yüklenemedi:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBlogs();
  }, []);
  
  const allCategories = new Set(blogs.map(blog => blog.category).filter(Boolean));
  const categories = ["Tümü", ...Array.from(allCategories)];
  
  const filteredBlogs = selectedCategory === "Tümü" 
    ? blogs 
    : blogs.filter(blog => blog.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-blue-50/70 to-indigo-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 flex items-center justify-center">
        <div className="text-center animate-pulse-slow">
          <div className="w-16 h-16 border-4 border-orange-500/30 border-t-orange-500 rounded-full mx-auto mb-4 animate-spin"></div>
          <p className="dark:text-gray-400 text-gray-600 text-xl">Yazılar yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-blue-50/70 to-indigo-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 pt-24 transition-all duration-1000 relative overflow-hidden animate-pulse-slow">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-4 dark:opacity-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] bg-gradient-to-r from-orange-100/30 via-blue-100/20 to-purple-100/30 dark:from-slate-800/30 dark:via-slate-700/20 dark:to-slate-800/30 animate-float"></div>
      </div>

      {/* HERO */}
      <section className="py-32 text-center relative z-10 animate-fadeInUp">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-purple-500/5 to-blue-500/5 dark:from-orange-500/15 dark:via-purple-500/15 dark:to-blue-500/15" />
        <div className="relative max-w-4xl mx-auto">
          <h1 className="dark:text-transparent text-gray-900 text-6xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500 bg-clip-text mb-8 animate-float-slow">
            Bloglar
          </h1>
          <p className="dark:text-gray-300 text-gray-700 text-2xl md:text-3xl max-w-3xl mx-auto mb-12 leading-relaxed animate-pulse">
            Düşüncelerin evrimleştiği yer. <span className="dark:text-orange-400 text-orange-600 font-semibold">3200+</span> yazı, <span className="dark:text-purple-400 text-purple-600 font-semibold">14K+</span> okunma.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg font-semibold">
            <span className="dark:text-gray-400 text-gray-600">AI • React • Backend • Frontend • Design • Düşünce</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fadeIn">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-4 rounded-3xl font-bold text-lg transition-all duration-500 group backdrop-blur-xl shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 ${selectedCategory === cat ? 'bg-gradient-to-r from-orange-600 to-purple-600 dark:from-orange-500 dark:to-purple-500 text-white shadow-orange-500/50' : 'bg-white/60 dark:bg-slate-800/60 border-2 border-white/30 dark:border-slate-700/50 dark:text-gray-200 text-gray-900 hover:bg-white/80 dark:hover:bg-slate-700/80'}`}
              >
                <span className="group-hover:animate-shimmer">{cat}</span>
              </button>
            ))}
          </div>
          <p className="text-center dark:text-gray-400 text-gray-600 text-xl font-medium animate-slideInRight">
            {filteredBlogs.length} yazı {selectedCategory.toLowerCase()} kategorisinde
          </p>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredBlogs.map((blog, index) => (
              <Link 
              to={`/blogs/${blog.id}`}
              key={blog.id}
              className="group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <article className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl p-8 border border-white/30 dark:border-slate-700/50 shadow-2xl group-hover:shadow-3xl group-hover:shadow-orange-500/20 group-hover:-translate-y-4 group-hover:scale-[1.02] transition-all duration-700 hover:border-orange-400 overflow-hidden animate-fadeInUp">
                {/* Category Badge */}
                <div className="absolute top-6 right-6">
                  <span className="px-4 py-2 bg-gradient-to-r from-orange-500/90 to-purple-500/90 dark:from-orange-400/90 dark:to-purple-400/90 backdrop-blur-sm text-white text-xs font-bold rounded-2xl shadow-lg group-hover:animate-pulse">
                    {blog.category}
                  </span>
                </div>

                {/* Author Avatar */}
                <div className="flex items-center gap-3 mb-6 group-hover:animate-float-slow">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-orange-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-xl group-hover:scale-110 transition-transform duration-300">
                    {blog.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold dark:text-white text-gray-900 text-sm">{blog.author}</p>
                    <p className="dark:text-gray-400 text-gray-600 text-xs">{blog.date}</p>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-black text-2xl mb-4 leading-tight dark:text-white text-gray-900 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="dark:text-gray-300 text-gray-700 text-lg leading-relaxed mb-8 line-clamp-3 group-hover:line-clamp-none">
                  {blog.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200/50 dark:border-slate-700/50">
                  <div className="flex items-center gap-4 text-sm dark:text-gray-400 text-gray-600">
                    <span className="flex items-center gap-1">
                      👁️ <CountUp end={blog.views || 0} duration={1} className="font-bold dark:text-white text-gray-900" />
                    </span>
                    <span className="flex items-center gap-1">
                      💬 <CountUp end={blog.comments || 0} duration={1} className="font-bold dark:text-white text-gray-900" />
                    </span>
                    <span>{blog.readTime}</span>
                  </div>
                  <span className="group-hover:translate-x-2 transition-transform duration-300 font-bold text-orange-600 dark:text-orange-400 text-lg">
                    Oku →
                  </span>
                </div>
              </article>
            </Link>
          ))}

          {filteredBlogs.length === 0 && (
            <div className="col-span-full text-center py-32 animate-bounce-slow">
              <div className="text-8xl mb-8 animate-pulse">📝</div>
              <h3 className="dark:text-white text-gray-900 text-4xl font-black mb-4">Henüz yazı yok</h3>
              <p className="dark:text-gray-400 text-gray-600 text-xl max-w-md mx-auto">
                Bu kategoride henüz yazı paylaşılmamış. İlk yazıyı sen yaz!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-32 relative z-10 animate-fadeIn">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="group animate-float">
              <div className="text-6xl mb-6 animate-bounce-slow">📚</div>
              <h3 className="text-5xl font-black mb-4 bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500 -webkit-bg-clip-text -webkit-text-fill-color transparent bg-clip-text">
                <CountUp end={3200} duration={2.5} />+
              </h3>
              <p className="dark:text-gray-300 text-gray-700 text-2xl font-bold">Evrimleşen Yazı</p>
            </div>
            <div className="group animate-float delay-200">
              <div className="text-6xl mb-6 animate-bounce-slow">👥</div>
              <h3 className="text-5xl font-black mb-4 bg-gradient-to-r from-emerald-600 to-green-600 dark:from-emerald-400 dark:to-green-400 -webkit-bg-clip-text -webkit-text-fill-color transparent bg-clip-text">
                <CountUp end={14000} duration={2.5} />+
              </h3>
              <p className="dark:text-gray-300 text-gray-700 text-2xl font-bold">Toplam Katkı</p>
            </div>
            <div className="group animate-float delay-400">
              <div className="text-6xl mb-6 animate-bounce-slow">🧠</div>
              <h3 className="text-5xl font-black mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 -webkit-bg-clip-text -webkit-text-fill-color transparent bg-clip-text">
                <CountUp end={8500} duration={2.5} />+
              </h3>
              <p className="dark:text-gray-300 text-gray-700 text-2xl font-bold">Aktif Düşünür</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
          <div className="bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-blue-500/10 dark:from-orange-500/20 dark:via-purple-500/20 dark:to-blue-500/20 backdrop-blur-xl rounded-3xl p-16 md:p-24 border border-white/20 dark:border-slate-800/50 shadow-2xl">
            <div className="text-7xl mb-8 animate-float">📬</div>
            <h2 className="dark:text-white text-gray-900 text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500 bg-clip-text">
              Yeni Yazı Uyarıları
            </h2>
            <p className="dark:text-gray-300 text-gray-700 text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed">
              En yeni düşüncelerden haberdar olun. Haftalık özetler ve öne çıkan yazılar e-posta kutunuza gelsin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Email adresinizi girin"
                className="flex-1 px-8 py-5 rounded-3xl bg-white/70 dark:bg-slate-800/70 border-2 border-white/40 dark:border-slate-700/50 text-lg placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 transition-all duration-500 font-semibold text-center"
              />
              <button className="px-12 py-5 bg-gradient-to-r from-orange-600 to-purple-600 dark:from-orange-500 dark:to-purple-500 hover:from-orange-700 hover:to-purple-700 dark:hover:from-orange-600 dark:hover:to-purple-600 text-white font-black text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 animate-pulse-slow flex items-center gap-3 justify-center">
                Abone Ol 🚀
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

