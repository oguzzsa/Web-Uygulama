import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function Community() {
  const [activeTab, setActiveTab] = useState("contributors"); // contributors, feed, ideas

  // Mock data
  const topContributors = [
    {
      rank: 1,
      id: 1,
      name: "Düşünür 1",
      username: "dusunur1",
      avatar: "https://ui-avatars.com/api/?name=D1&background=6366f1&color=fff",
      contributions: 156,
      posts: 23,
      evolutions: 45,
      badges: ["🏆", "⭐", "🔥"]
    },
    {
      rank: 2,
      id: 2,
      name: "Düşünür 2",
      username: "dusunur2",
      avatar: "https://ui-avatars.com/api/?name=D2&background=8b5cf6&color=fff",
      contributions: 134,
      posts: 18,
      evolutions: 38,
      badges: ["⭐", "🔥"]
    },
    {
      rank: 3,
      id: 3,
      name: "Düşünür 3",
      username: "dusunur3",
      avatar: "https://ui-avatars.com/api/?name=D3&background=a855f7&color=fff",
      contributions: 98,
      posts: 15,
      evolutions: 28,
      badges: ["🔥"]
    },
    {
      rank: 4,
      id: 4,
      name: "Düşünür 4",
      username: "dusunur4",
      avatar: "https://ui-avatars.com/api/?name=D4&background=ec4899&color=fff",
      contributions: 87,
      posts: 12,
      evolutions: 22,
      badges: []
    },
    {
      rank: 5,
      id: 5,
      name: "Düşünür 5",
      username: "dusunur5",
      avatar: "https://ui-avatars.com/api/?name=D5&background=14b8a6&color=fff",
      contributions: 76,
      posts: 10,
      evolutions: 18,
      badges: []
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "post",
      user: { name: "Düşünür 1", avatar: "https://ui-avatars.com/api/?name=D1&background=6366f1&color=fff" },
      action: "yeni yazı yayınladı",
      target: "Yapay Zeka İnsan Düşüncesini Değiştirir mi?",
      time: "2 saat önce"
    },
    {
      id: 2,
      type: "contribution",
      user: { name: "Düşünür 2", avatar: "https://ui-avatars.com/api/?name=D2&background=8b5cf6&color=fff" },
      action: "yazısına katkı yaptı",
      target: "Derin Çalışma Kültürü",
      time: "4 saat önce"
    },
    {
      id: 3,
      type: "evolution",
      user: { name: "Düşünür 3", avatar: "https://ui-avatars.com/api/?name=D3&background=a855f7&color=fff" },
      action: "yazısını evrimleştirdi",
      target: "Minimalizm ve Zihinsel Netlik",
      time: "6 saat önce"
    },
    {
      id: 4,
      type: "join",
      user: { name: "Düşünür 6", avatar: "https://ui-avatars.com/api/?name=D6&background=f59e0b&color=fff" },
      action: "topluluğa katıldı",
      target: "",
      time: "8 saat önce"
    },
    {
      id: 5,
      type: "post",
      user: { name: "Düşünür 4", avatar: "https://ui-avatars.com/api/?name=D4&background=ec4899&color=fff" },
      action: "yeni yazı yayınladı",
      target: "eXpression: Kendini İfade Etme Sanatı",
      time: "1 gün önce"
    }
  ];

  const ideas = [
    {
      id: 1,
      title: "Yapay Zeka Etiği Çalışma Grubu",
      description: "AI'nın etik kullanımı üzerine bir çalışma grubu oluşturmalıyız.",
      author: { name: "Düşünür 2", avatar: "https://ui-avatars.com/api/?name=D2&background=8b5cf6&color=fff" },
      votes: 45,
      comments: 12,
      tags: ["AI", "Etik", "Çalışma Grubu"]
    },
    {
      id: 2,
      title: "Haftalık Düşünce Tartışmaları",
      description: "Her hafta bir konu üzerinde topluluk tartışması başlatmalıyız.",
      author: { name: "Düşünür 3", avatar: "https://ui-avatars.com/api/?name=D3&background=a855f7&color=fff" },
      votes: 38,
      comments: 8,
      tags: ["Tartışma", "Topluluk"]
    },
    {
      id: 3,
      title: "DRVX Podcast",
      description: "Topluluk üyeleriyle röportajlar yapan bir podcast serisi başlatmalıyız.",
      author: { name: "Düşünür 1", avatar: "https://ui-avatars.com/api/?name=D1&background=6366f1&color=fff" },
      votes: 67,
      comments: 23,
      tags: ["Podcast", "Medya", "Röportaj"]
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition duration-500 pt-24 min-h-screen">

      {/* HERO */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-blue-500/10" />
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400">
              DRVX
            </span>
            <span className="ml-3 text-3xl md:text-4xl text-slate-400">Topluluk</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Düşünürler bir araya gelir
          </p>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                <CountUp end={8500} duration={2} />
              </h3>
              <p className="text-indigo-400 mt-2">Düşünür</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                <CountUp end={3200} duration={2} />
              </h3>
              <p className="text-indigo-400 mt-2">Yazı</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                <CountUp end={14000} duration={2} />
              </h3>
              <p className="text-indigo-400 mt-2">Katkı</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                <CountUp end={5200} duration={2} />
              </h3>
              <p className="text-indigo-400 mt-2">Evrim</p>
            </div>
          </div>
        </div>
      </section>

      {/* TABS */}
      <section className="py-6 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-2 border-b border-slate-700">
            <button
              onClick={() => setActiveTab("contributors")}
              className={`px-6 py-3 font-medium transition border-b-2 ${
                activeTab === "contributors"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              🏆 En Aktif Katkıcılar
            </button>
            <button
              onClick={() => setActiveTab("feed")}
              className={`px-6 py-3 font-medium transition border-b-2 ${
                activeTab === "feed"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              📢 Son Faaliyetler
            </button>
            <button
              onClick={() => setActiveTab("ideas")}
              className={`px-6 py-3 font-medium transition border-b-2 ${
                activeTab === "ideas"
                  ? "text-indigo-400 border-indigo-400"
                  : "text-slate-400 border-transparent hover:text-white"
              }`}
            >
              💡 Fikirler
            </button>
          </div>
        </div>
      </section>

      {/* TAB CONTENT */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Contributors Tab */}
          {activeTab === "contributors" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {/* Top 3 */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* 2nd */}
                <div className="bg-white/5 border border-slate-600 rounded-2xl p-6 text-center order-1 md:order-2 mt-8">
                  <div className="relative inline-block mb-4">
                    <img 
                      src={topContributors[1].avatar} 
                      alt={topContributors[1].name}
                      className="w-20 h-20 rounded-full mx-auto"
                    />
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-slate-500 text-white text-sm font-bold rounded-full">
                      2
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg">{topContributors[1].name}</h3>
                  <p className="text-slate-400 text-sm mb-3">@{topContributors[1].username}</p>
                  <div className="flex justify-center gap-2 mb-3">
                    {topContributors[1].badges.map((badge, i) => (
                      <span key={i} className="text-xl">{badge}</span>
                    ))}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Katkı</span>
                      <span className="text-indigo-400 font-semibold">{topContributors[1].contributions}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Yazı</span>
                      <span className="text-indigo-400 font-semibold">{topContributors[1].posts}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Evrim</span>
                      <span className="text-green-400 font-semibold">{topContributors[1].evolutions}</span>
                    </div>
                  </div>
                </div>

                {/* 1st */}
                <div className="bg-gradient-to-b from-yellow-600/20 to-transparent border border-yellow-500/50 rounded-2xl p-6 text-center order-2 md:order-1">
                  <div className="relative inline-block mb-4">
                    <img 
                      src={topContributors[0].avatar} 
                      alt={topContributors[0].name}
                      className="w-24 h-24 rounded-full mx-auto ring-4 ring-yellow-500"
                    />
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-500 text-black text-sm font-bold rounded-full">
                      1
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-xl">{topContributors[0].name}</h3>
                  <p className="text-slate-400 text-sm mb-3">@{topContributors[0].username}</p>
                  <div className="flex justify-center gap-2 mb-3">
                    {topContributors[0].badges.map((badge, i) => (
                      <span key={i} className="text-xl">{badge}</span>
                    ))}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Katkı</span>
                      <span className="text-indigo-400 font-semibold">{topContributors[0].contributions}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Yazı</span>
                      <span className="text-indigo-400 font-semibold">{topContributors[0].posts}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Evrim</span>
                      <span className="text-green-400 font-semibold">{topContributors[0].evolutions}</span>
                    </div>
                  </div>
                </div>

                {/* 3rd */}
                <div className="bg-white/5 border border-slate-600 rounded-2xl p-6 text-center order-3 mt-8">
                  <div className="relative inline-block mb-4">
                    <img 
                      src={topContributors[2].avatar} 
                      alt={topContributors[2].name}
                      className="w-20 h-20 rounded-full mx-auto"
                    />
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-600 text-white text-sm font-bold rounded-full">
                      3
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg">{topContributors[2].name}</h3>
                  <p className="text-slate-400 text-sm mb-3">@{topContributors[2].username}</p>
                  <div className="flex justify-center gap-2 mb-3">
                    {topContributors[2].badges.map((badge, i) => (
                      <span key={i} className="text-xl">{badge}</span>
                    ))}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Katkı</span>
                      <span className="text-indigo-400 font-semibold">{topContributors[2].contributions}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Yazı</span>
                      <span className="text-indigo-400 font-semibold">{topContributors[2].posts}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Evrim</span>
                      <span className="text-green-400 font-semibold">{topContributors[2].evolutions}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rest */}
              <div className="space-y-3">
                {topContributors.slice(3).map((contributor) => (
                  <Link 
                    key={contributor.id}
                    to={`/profile/${contributor.username}`}
                    className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-indigo-500/50 transition"
                  >
                    <span className="w-8 text-center font-bold text-slate-400">{contributor.rank}</span>
                    <img 
                      src={contributor.avatar} 
                      alt={contributor.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{contributor.name}</h4>
                      <p className="text-sm text-slate-400">@{contributor.username}</p>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div className="text-center">
                        <p className="font-semibold text-indigo-400">{contributor.contributions}</p>
                        <p className="text-slate-500">Katkı</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-white">{contributor.posts}</p>
                        <p className="text-slate-500">Yazı</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-green-400">{contributor.evolutions}</p>
                        <p className="text-slate-500">Evrim</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {/* Feed Tab */}
          {activeTab === "feed" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {recentActivity.map((activity) => (
                <div 
                  key={activity.id}
                  className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <img 
                    src={activity.user.avatar} 
                    alt={activity.user.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="text-slate-300">
                      <span className="font-semibold text-white">{activity.user.name}</span>
                      {" "}{activity.action}
                      {activity.target && (
                        <span className="text-indigo-400"> {activity.target}</span>
                      )}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">{activity.time}</p>
                  </div>
                  <span className="text-2xl">
                    {activity.type === "post" && "📝"}
                    {activity.type === "contribution" && "🤝"}
                    {activity.type === "evolution" && "🔄"}
                    {activity.type === "join" && "👋"}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {/* Ideas Tab */}
          {activeTab === "ideas" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {/* New Idea Button */}
              <button className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:border-indigo-500/50 transition mb-6">
                <p className="text-slate-400">💡 Yeni bir fikir ekle...</p>
              </button>

              {ideas.map((idea) => (
                <div 
                  key={idea.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center gap-1">
                      <button className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 transition">
                        ▲
                      </button>
                      <span className="font-bold text-white">{idea.votes}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white text-lg mb-2">{idea.title}</h3>
                      <p className="text-slate-400 mb-3">{idea.description}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <img 
                            src={idea.author.avatar} 
                            alt={idea.author.name}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-sm text-slate-400">{idea.author.name}</span>
                        </div>
                        <span className="text-slate-600">•</span>
                        <span className="text-sm text-slate-400">💬 {idea.comments} yorum</span>
                        <div className="flex gap-2">
                          {idea.tags.map((tag, i) => (
                            <span key={i} className="px-2 py-1 bg-white/10 rounded-full text-xs text-slate-400">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Topluluğa Katıl</h2>
        <p className="mb-6 opacity-90">Düşüncelerini paylaş, birlikte evrimleş.</p>
        <Link 
          to="/register" 
          className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:shadow-xl hover:scale-105 transition"
        >
          Üye Ol
        </Link>
      </section>

    </div>
  );
}

