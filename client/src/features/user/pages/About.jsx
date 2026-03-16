import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-900 dark:to-gray-900 py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5 dark:from-orange-500/10" />
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="dark:text-white text-gray-900 text-6xl md:text-7xl font-black bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 bg-clip-text text-transparent mb-6">
            DRVX
          </h1>
          <p className="dark:text-gray-300 text-gray-700 text-2xl font-mono mb-4">
            Depth Reflection Version Expression
          </p>
          <p className="dark:text-gray-400 text-gray-600 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            İçerik tüket. Düşünceyi evrimleştir.
          </p>
        </div>
      </section>

      {/* Misyon & Vizyon */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto space-y-20">
          {/* Misyon */}
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="dark:text-white text-gray-900 text-4xl lg:text-5xl font-black mb-8">
                Misyonumuz
              </h2>
              <p className="dark:text-gray-300 text-gray-700 text-xl leading-relaxed max-w-2xl">
                Kullanıcıların anonim olarak özgürce düşüncelerini paylaşmalarını sağlayarak, içerik tüketim kültürünü dönüştürmek ve bireysel düşünce evrimini desteklemek.
              </p>
              <ul className="mt-8 space-y-4 text-lg">
                <li className="flex items-center gap-3 dark:text-gray-400 text-gray-600">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">1</span>
                  Anonim özgürlük
                </li>
                <li className="flex items-center gap-3 dark:text-gray-400 text-gray-600">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">2</span>
                  Düşünce evrimi
                </li>
                <li className="flex items-center gap-3 dark:text-gray-400 text-gray-600">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">3</span>
                  Teknolojik mükemmellik
                </li>
              </ul>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="w-full aspect-square bg-gradient-to-br from-orange-100 to-yellow-100 dark:from-slate-800 dark:to-slate-700 rounded-3xl shadow-2xl p-12 flex items-center justify-center">
                  <div className="text-8xl animate-pulse">🧠</div>
                </div>
              </div>
            </div>
          </div>

          {/* Vizyon */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="flex-1">
              <h2 className="dark:text-white text-gray-900 text-4xl lg:text-5xl font-black mb-8">
                Vizyonumuz
              </h2>
              <p className="dark:text-gray-300 text-gray-700 text-xl leading-relaxed max-w-2xl">
                İçerik tüketiminin ötesine geçerek, her bireyin düşüncelerini evrimleştiren global bir düşünce platformu olmak.
              </p>
              <ul className="mt-8 space-y-4 text-lg">
                <li className="flex items-center gap-3 dark:text-gray-400 text-gray-600">
                  <span className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">1</span>
                  Global erişim
                </li>
                <li className="flex items-center gap-3 dark:text-gray-400 text-gray-600">
                  <span className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">2</span>
                  AI entegrasyon
                </li>
                <li className="flex items-center gap-3 dark:text-gray-400 text-gray-600">
                  <span className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">3</span>
                  Topluluk odaklı
                </li>
              </ul>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="w-full aspect-square bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 rounded-3xl shadow-2xl p-12 flex items-center justify-center">
                  <div className="text-8xl animate-pulse">🌍</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Tech Stack */}
      <section className="py-24 px-4 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="dark:text-white text-gray-900 text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r dark:from-orange-400 from-gray-800 to-purple-600 bg-clip-text text-transparent">
              Teknoloji Yığını
            </h2>
            <p className="dark:text-gray-400 text-gray-600 text-xl max-w-2xl mx-auto">
              Modern teknolojilerle geliştirildi
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer hover:bg-white dark:hover:bg-slate-800">
              <div className="text-5xl mb-6">⚛️</div>
              <h3 className="dark:text-white text-gray-900 font-bold text-2xl mb-4">React 19</h3>
              <p className="dark:text-gray-400 text-gray-600 text-lg">Next-gen React</p>
            </div>
            <div className="group p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer hover:bg-white dark:hover:bg-slate-800">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="dark:text-white text-gray-900 font-bold text-2xl mb-4">Vite</h3>
              <p className="dark:text-gray-400 text-gray-600 text-lg">Ultra-fast build</p>
            </div>
            <div className="group p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer hover:bg-white dark:hover:bg-slate-800">
              <div className="text-5xl mb-6">💨</div>
              <h3 className="dark:text-white text-gray-900 font-bold text-2xl mb-4">Tailwind 4</h3>
              <p className="dark:text-gray-400 text-gray-600 text-lg">Utility-first CSS</p>
            </div>
            <div className="group p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer hover:bg-white dark:hover:bg-slate-800">
              <div className="text-5xl mb-6">⚙️</div>
              <h3 className="dark:text-white text-gray-900 font-bold text-2xl mb-4">Express</h3>
              <p className="dark:text-gray-400 text-gray-600 text-lg">Node.js API</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

