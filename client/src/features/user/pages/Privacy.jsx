import React from 'react';

const Privacy = () => {
  return (
    <div className="py-20 px-4 max-w-4xl mx-auto prose prose-lg max-w-none">
      <h1 className="dark:text-white text-gray-900 text-4xl font-bold text-center mb-12">Gizlilik Politikası</h1>
      <div className="bg-white rounded-2xl shadow-xl p-12">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">1. Veri Toplama</h2>
          <p>
            Platform anonim yazılar için IP saklamaz. Kayıtlı kullanıcılar için email/username saklanır.
          </p>
        </section>
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">2. Cookies</h2>
          <p>
            Auth token ve dark mode tercihi localStorage'da saklanır. Üçüncü parti cookie yok.
          </p>
        </section>
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">3. Veri Paylaşımı</h2>
          <p>
            Veri üçüncü partilerle paylaşılmaz. Contact form mesajları admin panelde görünür.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-6">4. Değişiklikler</h2>
          <p>
            Politika değişirse ana sayfada duyurulur. Son güncelleme: {new Date().getFullYear()}
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;

