import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-orange-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-yellow-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-400/10 to-orange-400/10 rounded-full blur-3xl animate-ping" />
      </div>

      {/* Hero */}
      <section className="relative z-10 bg-gradient-to-br from-indigo-900 via-purple-900/80 to-pink-800 text-white py-36 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="inline-block mb-12"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="text-7xl mx-auto w-fit"
            >
              ✨
            </motion.div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-7xl md:text-9xl font-black bg-gradient-to-r from-white via-yellow-200/90 to-orange-200 bg-clip-text text-transparent mb-8 leading-tight drop-shadow-2xl"
          >
            DRVx
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="inline-flex items-center gap-4 bg-white/20 dark:bg-white/30 backdrop-blur-3xl px-10 py-6 rounded-3xl mb-12 border border-white/30 shadow-2xl"
          >
            <span className="text-2xl font-mono tracking-wide text-yellow-300 font-medium">Depth Reflection Version Expression</span>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-2xl md:text-3xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed opacity-95 drop-shadow-lg"
          >
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              className="font-black text-5xl md:text-6xl text-yellow-300 block mb-6 drop-shadow-2xl"
            >
              "
            </motion.span>
            <span className="font-light italic">İçerik tüket. Düşünceyi evrimleştir.</span>
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.6 }}
              className="font-black text-5xl md:text-6xl text-yellow-300 block mt-6 drop-shadow-2xl"
            >
              "
            </motion.span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="flex flex-col lg:flex-row gap-8 justify-center items-center max-w-3xl mx-auto"
          >
            <Link 
              to="/anonimyazı" 
              className="group relative bg-white/20 backdrop-blur-xl hover:bg-white/30 text-white px-14 py-10 rounded-3xl font-bold text-2xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:scale-110 hover:-translate-y-4 border-2 border-white/30 hover:border-white/50 flex items-center gap-4 text-center py-12 min-w-[18rem]"
            >
              <motion.span 
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.5 }}
              >
                🚀 Hemen Yazmaya Başla
              </motion.span>
              <motion.svg 
                className="w-8 h-8 group-hover:translate-x-4 transition-all duration-700 flex-shrink-0" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </Link>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 2 }}
              className="text-left lg:text-center"
            >
              <Link 
                to="/blogs" 
                className="group border-2 border-white/40 hover:border-white/70 text-white/90 hover:text-white px-12 py-8 rounded-3xl font-bold xl:text-lg hover:bg-white/20 backdrop-blur-xl transition-all duration-700 shadow-2xl hover:shadow-3xl flex items-center gap-3 hover:-translate-y-1"
              >
                <span>📖 Keşfet (50K+ yazı)</span>
                <svg className="w-6 h-6 group-hover:translate-x-2 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Neden DRVx Features */}
      <section className="relative z-10 py-32 px-6 lg:px-8 bg-gradient-to-b from-white/60 to-slate-50/60 dark:from-slate-900/60 dark:to-slate-800/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="dark:text-white text-gray-900 text-5xl lg:text-6xl font-black bg-gradient-to-r dark:from-orange-400 from-gray-800 via-orange-500 to-purple-600 bg-clip-text text-transparent mb-8">
              Neden DRVx?
            </h2>
            <p className="dark:text-gray-300 text-gray-700 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              <strong className="block text-2xl mb-6 font-black dark:text-white text-gray-900">Herkese Açık Topluluk</strong>
              Üye olmadan anonim fikir paylaşım özgürlüğü. Üye olarak profil, kaydetme, etkileşim.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-24">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-12 rounded-4xl shadow-2xl hover:shadow-3xl hover:-translate-y-8 transition-all duration-800 border border-white/50 dark:border-slate-700/50 cursor-pointer overflow-hidden hover:bg-white dark:hover:bg-slate-800"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 dark:from-blue-400/20 to-blue-600/10 dark:to-blue-500/20 scale-110 group-hover:scale-100 transition-all duration-800 rounded-4xl" />
              <div className="relative z-10">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:shadow-3xl group-hover:rotate-12 transition-all duration-800 text-5xl font-bold">
                  👤
                </div>
                <h3 className="dark:text-white text-gray-900 text-3xl lg:text-4xl font-black mb-8 text-center drop-shadow-2xl">Anonim Fikir Özgürlüğü</h3>
                <p className="dark:text-gray-400 text-gray-600 text-lg md:text-xl leading-relaxed text-center max-w-md mx-auto drop-shadow-md">
                  Üye olmadan da yazın. Tamamen gizli kimlik - özgürce fikirlerinizi paylaşın, topluluğun parçası olun.
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-12 rounded-4xl shadow-2xl hover:shadow-3xl hover:-translate-y-8 transition-all duration-800 border border-white/50 dark:border-slate-700/50 cursor-pointer overflow-hidden hover:bg-white dark:hover:bg-slate-800"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 dark:from-emerald-400/20 to-emerald-600/10 dark:to-emerald-500/20 scale-110 group-hover:scale-100 transition-all duration-800 rounded-4xl" />
              <div className="relative z-10">
                <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:shadow-3xl group-hover:rotate-12 transition-all duration-800 text-5xl font-bold">
                  👥
                </div>
                <h3 className="dark:text-white text-gray-900 text-3xl lg:text-4xl font-black mb-8 text-center drop-shadow-2xl">Üye Avantajları</h3>
                <p className="dark:text-gray-400 text-gray-600 text-lg md:text-xl leading-relaxed text-center max-w-md mx-auto drop-shadow-md">
                  Profil oluşturun, yazılar kaydedin, topluluk etkileşimi, bildirimler, kişiselleştirilmiş deneyim.
                </p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-12 rounded-4xl shadow-2xl hover:shadow-3xl hover:-translate-y-8 transition-all duration-800 border border-white/50 dark:border-slate-700/50 cursor-pointer overflow-hidden hover:bg-white dark:hover:bg-slate-800"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 dark:from-purple-400/20 to-purple-600/10 dark:to-purple-500/20 scale-110 group-hover:scale-100 transition-all duration-800 rounded-4xl" />
              <div className="relative z-10">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:shadow-3xl group-hover:rotate-12 transition-all duration-800 text-5xl font-bold">
                  📚
                </div>
                <h3 className="dark:text-white text-gray-900 text-3xl lg:text-4xl font-black mb-8 text-center drop-shadow-2xl">Düşünerek Öğren</h3>
                <p className="dark:text-gray-400 text-gray-600 text-lg md:text-xl leading-relaxed text-center max-w-md mx-auto drop-shadow-md">
                  Bloglarda eğitimi ön plana çıkarın. İçerik tüketmeyin, düşünerek öğrenin ve evrimleştirin. DRVx öğrenme deneyiminizi dönüştürür.
                </p>
              </div>
            </motion.div>

            {/* Philosophy Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="group relative bg-gradient-to-br from-orange-500/5 to-pink-500/5 dark:from-orange-400/20 dark:to-pink-400/20 p-12 rounded-4xl shadow-2xl hover:shadow-3xl hover:-translate-y-6 transition-all duration-800 border border-orange-200/50 dark:border-orange-400/50 backdrop-blur-xl hover:bg-gradient-to-br hover:from-orange-500/10 hover:to-pink-500/10 cursor-pointer col-span-full lg:col-span-3"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-400/20 to-transparent" />
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:shadow-3xl group-hover:rotate-6 transition-all duration-800 text-5xl font-bold">
                  🧠
                </div>
                <h3 className="dark:text-white text-gray-900 text-4xl lg:text-5xl font-black mb-8 drop-shadow-2xl">DRVx Felsefesi</h3>
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="dark:text-gray-300 text-gray-700 text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto drop-shadow-lg"
                >
                  <span className="font-black text-4xl text-orange-600 block mb-6 drop-shadow-2xl">"</span>
                  <span className="font-light italic">İçerik tüket. Düşünceyi evrimleştir.</span>
                  <span className="font-black text-4xl text-orange-600 block mt-6 drop-shadow-2xl">"</span>
                </motion.p>
              </div>
            </motion.div>
          </div>

          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid md:grid-cols-4 gap-8 pt-24"
          >
            <div className="group text-center p-10 lg:p-12 bg-gradient-to-b from-white/90 to-gray-50/90 dark:from-slate-800/90 dark:to-slate-700/90 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 border border-white/70 dark:border-slate-600/70 backdrop-blur-xl">
              <motion.div 
                className="text-6xl font-black text-blue-600 mb-6 group-hover:scale-110 transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                100K+
              </motion.div>
              <div className="text-2xl font-bold dark:text-white text-gray-900 mb-4">Yazı</div>
              <p className="dark:text-gray-400 text-gray-600 text-lg font-medium">Toplam paylaşılan</p>
            </div>
            <div className="group text-center p-10 lg:p-12 bg-gradient-to-b from-white/90 to-gray-50/90 dark:from-slate-800/90 dark:to-slate-700/90 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 border border-white/70 dark:border-slate-600/70 backdrop-blur-xl">
              <motion.div 
                className="text-6xl font-black text-emerald-600 mb-6 group-hover:scale-110 transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                50K+
              </motion.div>
              <div className="text-2xl font-bold dark:text-white text-gray-900 mb-4">Kullanıcı</div>
              <p className="dark:text-gray-400 text-gray-600 text-lg font-medium">Aktif anonim yazar</p>
            </div>
            <div className="group text-center p-10 lg:p-12 bg-gradient-to-b from-white/90 to-gray-50/90 dark:from-slate-800/90 dark:to-slate-700/90 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 border border-white/70 dark:border-slate-600/70 backdrop-blur-xl">
              <motion.div 
                className="text-6xl font-black text-purple-600 mb-6 group-hover:scale-110 transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                99.9%
              </motion.div>
              <div className="text-2xl font-bold dark:text-white text-gray-900 mb-4">Uptime</div>
              <p className="dark:text-gray-400 text-gray-600 text-lg font-medium">Her zaman erişilebilir</p>
            </div>
            <div className="group text-center p-10 lg:p-12 bg-gradient-to-b from-white/90 to-gray-50/90 dark:from-slate-800/90 dark:to-slate-700/90 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 border border-white/70 dark:border-slate-600/70 backdrop-blur-xl">
              <motion.div 
                className="text-6xl font-black text-orange-600 mb-6 group-hover:scale-110 transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                0s
              </motion.div>
              <div className="text-2xl font-bold dark:text-white text-gray-900 mb-4">Setup</div>
              <p className="dark:text-gray-400 text-gray-600 text-lg font-medium">npm run dev</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Epic CTA */}
      <section className="relative z-10 py-36 px-6 lg:px-8 bg-gradient-to-r from-orange-600 via-pink-600/90 to-purple-700 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(255,255,255,0.1),transparent)]" />
        <div className="relative max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-7xl lg:text-8xl mb-12 animate-bounce"
          >
            🎉
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-6xl lg:text-7xl font-black mb-12 drop-shadow-2xl leading-tight bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent"
          >
            DRVx Deneyimine <span className="text-yellow-300 drop-shadow-lg">Başla</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl lg:text-3xl opacity-95 mb-16 drop-shadow-lg max-w-3xl mx-auto leading-relaxed"
          >
            Düşünerek öğren. İçerik tüketme çağını bitir.
          </motion.p>
          
          <motion.div 
            className="flex flex-col xl:flex-row gap-8 justify-center items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/anonimyazı" 
              className="group relative bg-white/30 dark:bg-white/40 backdrop-blur-xl text-orange-900 font-black py-12 px-20 lg:px-24 rounded-4xl text-2xl lg:text-3xl shadow-3xl hover:shadow-4xl transition-all duration-800 hover:scale-110 hover:-translate-y-6 border-4 border-white/40 hover:border-white/60 flex items-center gap-6 min-h-[5rem] justify-center"
            >
              <motion.span 
                initial={{ x: -30 }}
                whileHover={{ x: 0 }}
                className="relative z-10"
              >
                🚀 İlk Yazını Yaz
              </motion.span>
              <motion.svg 
                className="w-10 h-10 flex-shrink-0 group-hover:translate-x-6 transition-all duration-800 drop-shadow-lg" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                whileHover={{ scale: 1.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </Link>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Link 
                to="/blogs" 
                className="group border-4 border-white/50 hover:border-white/80 text-white hover:text-yellow-300 px-16 py-10 rounded-4xl font-bold text-xl lg:text-2xl hover:bg-white/30 backdrop-blur-xl transition-all duration-800 shadow-3xl hover:shadow-4xl hover:-translate-y-4 flex items-center gap-4 text-center"
              >
                <span className="relative z-10">📚 Keşfet (100K+ yazı)</span>
                <motion.svg 
                  className="w-8 h-8 group-hover:translate-x-4 transition-all duration-700 flex-shrink-0 drop-shadow-lg" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </motion.svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

