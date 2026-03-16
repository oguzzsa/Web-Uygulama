import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { blogAPI, authHelpers } from '../../../services/api';
import { useDarkMode } from '../../../shared/context/DarkModeContext';

export default function ContributionModal({ isOpen, onClose, blogId, contributionToEdit, onContributionAdded, onContributionUpdated }) {
  const { darkMode } = useDarkMode();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [contributionId, setContributionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (contributionToEdit) {
      setTitle(contributionToEdit.title || '');
      setContent(contributionToEdit.content || '');
      setContributionId(contributionToEdit.id);
    } else {
      setTitle('');
      setContent('');
      setContributionId(null);
    }
  }, [contributionToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!localStorage.getItem('anon_session')) {
        const anonSession = 'anon_' + Date.now();
        localStorage.setItem('anon_session', anonSession);
      }

      const data = { title, content };
      let response;
      if (contributionId) {
        response = await blogAPI.updateContribution(contributionId, data);
        if (response.success && onContributionUpdated) {
          onContributionUpdated(response.contribution);
        }
      } else {
        response = await blogAPI.contribute(blogId, data);
        if (response.success && onContributionAdded) {
          onContributionAdded(response.contribution);
        }
      }
      onClose();
    } catch (err) {
      setError(err.message || 'İşlem başarısız');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const isAuthenticated = authHelpers.isAuthenticated();
  const contributorName = isAuthenticated ? authHelpers.getUser()?.name : 'Anonim Katkı';

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/30 dark:border-slate-700/50"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-slate-800/50 p-8 rounded-t-3xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-3xl font-black bg-gradient-to-r from-orange-600 via-yellow-500 to-purple-600 dark:from-orange-400 dark:via-yellow-400 dark:to-purple-500 bg-clip-text text-transparent">
              🧬 {contributionId ? 'Katkıyı Düzenle' : 'Yazıya Katkı Yap'}
            </h2>
            <button 
              onClick={onClose}
              className="p-3 rounded-2xl bg-gray-200/50 dark:bg-slate-700/50 hover:bg-gray-300 dark:hover:bg-slate-600 transition-all duration-300 hover:scale-110"
            >
              ✕
            </button>
          </div>
          <p className="dark:text-gray-400 text-gray-600 text-lg">
            {contributorName} olarak katkıda bulunuyorsun
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="p-4 bg-rose-100 dark:bg-rose-900/50 border border-rose-200 dark:border-rose-800 rounded-2xl animate-pulse">
              <p className="dark:text-rose-300 text-rose-800 font-medium">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-lg font-bold dark:text-gray-200 text-gray-900 mb-3">
              Katkı Başlığı
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Bu katkıda neyi evrimleştirdin?"
              className="w-full p-5 border-2 border-gray-200/50 dark:border-slate-600/50 bg-white/50 dark:bg-slate-700/50 rounded-2xl text-lg dark:text-gray-200 text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 transition-all duration-300 hover:shadow-lg font-semibold"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-lg font-bold dark:text-gray-200 text-gray-900 mb-3">
              Katkı İçeriği
            </label>
            <textarea
              rows="8"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Yazıyı nasıl geliştirdin? Yeni fikir, düzeltme veya ekleme?"
              className="w-full p-5 border-2 border-gray-200/50 dark:border-slate-600/50 bg-white/50 dark:bg-slate-700/50 rounded-2xl text-lg dark:text-gray-200 text-gray-900 placeholder-gray-500 resize-vertical focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 transition-all duration-300 hover:shadow-lg font-medium"
              required
              disabled={loading}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="submit"
              disabled={loading || !title.trim() || !content.trim()}
              className="flex-1 bg-gradient-to-r from-orange-600 to-purple-600 dark:from-orange-500 dark:to-purple-500 hover:from-orange-700 hover:to-purple-700 text-white font-black py-5 px-8 rounded-2xl text-xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 flex items-center gap-3 justify-center disabled:from-gray-400 disabled:to-gray-500"
            >
              {loading ? (
                <>
                  <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  Evrimleştiriliyor...
                </>
              ) : (
                `🧬 ${contributionId ? 'Katkıyı Güncelle' : 'Katkıyı Ekle'}`
              )}
            </button>
            <button 
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-8 py-5 border-2 border-gray-300 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 hover:bg-white dark:hover:bg-slate-600 text-gray-900 dark:text-gray-200 font-bold rounded-2xl text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              İptal
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
