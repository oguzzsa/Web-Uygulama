import React, { useState, useContext } from 'react';
import { useDarkMode } from '../../../shared/context/DarkModeContext';
import { contactAPI } from '../../../services/api';

const Contact = () => {
  const { darkMode } = useDarkMode();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      await contactAPI.send(formData);
      setStatus('🎉 Mesajınız başarıyla gönderildi! En kısa sürede cevaplayacağız.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('❌ Bir hata oluştu. Lütfen tekrar deneyin.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/70 via-blue-50/70 to-indigo-50/70 dark:from-slate-900/80 dark:via-slate-800/80 dark:to-gray-900/80 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="dark:text-transparent text-gray-900 text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500 bg-clip-text mb-6">
            İletişim
          </h1>
          <p className="dark:text-gray-300 text-gray-700 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            Sorularınız ve önerileriniz için aşağıdaki formu kullanın. Size en kısa sürede döneceğiz.
          </p>
        </div>

        {/* Status Message */}
        {status && (
          <div className={`p-8 rounded-3xl shadow-2xl transform transition-all duration-500 mb-16 ${
            status.includes('başarıyla') 
              ? 'bg-gradient-to-r from-emerald-400 to-green-500 dark:from-emerald-500 dark:to-emerald-600 text-white shadow-emerald-500/50' 
              : 'bg-gradient-to-r from-rose-400 to-red-500 dark:from-rose-500 dark:to-red-600 text-white shadow-red-500/50'
          }`}>
            <div className="flex items-start gap-4">
              {status.includes('başarıyla') ? (
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">✅</span>
                </div>
              ) : (
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⚠️</span>
                </div>
              )}
              <div>
                <h3 className="font-bold text-2xl mb-2">
                  {status.includes('başarıyla') ? 'Başarılı!' : 'Hata!'}
                </h3>
                <p className="opacity-90">{status}</p>
              </div>
            </div>
          </div>
        )}

        {/* Contact Form */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-10 md:p-12 rounded-3xl shadow-2xl border border-white/30 dark:border-slate-700/50 mb-20">
          <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
            <div>
              <label className="block dark:text-gray-200 text-gray-900 text-lg font-semibold mb-4">
                Ad Soyad
              </label>
              <input 
                type="text" 
                placeholder="Adınızı yazın..." 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-6 dark:bg-slate-700/50 bg-white/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 text-lg placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 hover:border-orange-400 hover:shadow-md"
                required
              />
            </div>

            <div>
              <label className="block dark:text-gray-200 text-gray-900 text-lg font-semibold mb-4">
                E-posta
              </label>
              <input 
                type="email" 
                placeholder="email@example.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-6 dark:bg-slate-700/50 bg-white/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 text-lg placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 hover:border-orange-400 hover:shadow-md"
                required
              />
            </div>

            <div>
              <label className="block dark:text-gray-200 text-gray-900 text-lg font-semibold mb-4">
                Mesajınız
              </label>
              <textarea 
                placeholder="Mesajınızı detaylı bir şekilde yazın..." 
                rows="6"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-6 dark:bg-slate-700/50 bg-white/50 border-2 dark:border-slate-600 border-gray-200 dark:text-gray-200 text-gray-900 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 text-lg placeholder-gray-400 dark:placeholder-gray-500 resize-vertical transition-all duration-300 hover:border-orange-400 hover:shadow-md font-medium"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-600 to-purple-600 dark:from-orange-500 dark:to-purple-500 hover:from-orange-700 hover:to-purple-700 dark:hover:from-orange-600 dark:hover:to-purple-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-black py-8 px-12 rounded-3xl text-xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                <>
                  📤 Mesaj Gönder
                </>
              )}
            </button>
          </form>
        </div>

        {/* FAQ Section */}
        <section className="space-y-8">
          <div className="text-center mb-16">
            <h2 className="dark:text-white text-gray-900 text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500 bg-clip-text">
              Sıkça Sorulan Sorular
            </h2>
            <p className="dark:text-gray-400 text-gray-600 text-xl max-w-2xl mx-auto">
              En çok merak edilen konular hakkında bilgi edinin
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="group p-8 dark:bg-slate-800/70 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 dark:border-slate-700/50 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="flex items-start gap-4 mb-6">
                <span className="w-10 h-10 dark:bg-orange-500 bg-orange-500 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-300">1</span>
                <div>
                  <h3 className="dark:text-white text-gray-900 font-bold text-xl mb-2">Anonim paylaşım nasıl yapılır?</h3>
                  <p className="dark:text-gray-300 text-gray-700 leading-relaxed">
                    Ana sayfada "Anonim Yazı" butonuna tıklayın ve düşüncelerinizi özgürce paylaşın. Kimse kim olduğunuzu bilemez.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-8 dark:bg-slate-800/70 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 dark:border-slate-700/50 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="flex items-start gap-4 mb-6">
                <span className="w-10 h-10 bg-purple-500 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-300">2</span>
                <div>
                  <h3 className="dark:text-white text-gray-900 font-bold text-xl mb-2">Destek saatleri nelerdir?</h3>
                  <p className="dark:text-gray-300 text-gray-700 leading-relaxed">
                    Hafta içi 09:00-18:00 saatleri arasında destek ekibimiz aktif. Form üzerinden 7/24 ulaşabilirsiniz.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-8 dark:bg-slate-800/70 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 dark:border-slate-700/50 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="flex items-start gap-4 mb-6">
                <span className="w-10 h-10 dark:bg-orange-500 bg-orange-500 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-300">3</span>
                <div>
                  <h3 className="dark:text-white text-gray-900 font-bold text-xl mb-2">Öneri göndermek isterim</h3>
                  <p className="dark:text-gray-300 text-gray-700 leading-relaxed">
                    Bu formu kullanarak platform için öneri, şikayet veya yeni özellik taleplerinizi iletebilirsiniz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;

