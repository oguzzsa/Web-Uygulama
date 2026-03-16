import React from 'react';

const Terms = () => {
  return (
    <div className="py-20 px-4 max-w-4xl mx-auto prose prose-lg max-w-none">
      <h1 className="dark:text-white text-gray-900 text-4xl font-bold text-center mb-12">Kullanım Şartları</h1>
      <div className="bg-white rounded-2xl shadow-xl p-12 space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">1. Kabul</h2>
          <p>
            Platformu kullanarak şartları kabul edersiniz. Anonim yazılar dahil tüm içerik kullanıcı sorumluluğundadır.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">2. İçerik</h2>
          <p>
            Telif hakkı ihlali, nefret söylemi yasaktır. İhlal durumunda silinir.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">3. Hesap</h2>
          <p>
            Hesap bilgileri doğru olmalı. Paylaşım yasaktır.
          </p>
        </section>
        <section className="pt-8 border-t">
          <p className="text-sm text-gray-500">
            Son güncelleme: {new Date().getFullYear()}
          </p>
        </section>
      </div>
    </div>
  );
};

export default Terms;

