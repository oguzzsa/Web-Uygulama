// API Service - Backend API'leri ile iletişim

// Vite proxy kullanıyor - /api istekleri backend'e yönlendirilir
const API_BASE_URL = '/api';

// Helper: API request
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}/${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add auth token OR anon_session
  const token = localStorage.getItem('authToken') || localStorage.getItem('drvx_token');
  const anonSession = localStorage.getItem('anon_session');
  
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  if (anonSession) {
    config.headers['X-Anon-Session'] = anonSession;
  }

  try {
    const response = await fetch(url, config);
    
    const text = await response.text();

    // HTML fallback detection
    if (!response.ok || text.includes('<!DOCTYPE') || text.includes('<html')) {
      throw new Error(`Backend hatası ${response.status}: ${text.slice(0,100)}... Backend aktif mi? (localhost:3001)`);
    }

    const data = JSON.parse(text);

    return data;
  } catch (error) {
    console.error('API Error:', url, error);
    if (error.message.includes('Unexpected token')) {
      throw new Error('Backend hatası - Server aktif mi?');
    }
    throw error;
  }
};

// ==================== Health API ====================
export const healthAPI = {
  check: () => apiRequest('health'),
};

// ==================== Blog API ====================
export const blogAPI = {
  // Tüm blogları getir (public blogs)
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`blogs${queryString ? `?${queryString}` : ''}`);
  },

  // Anonim kullanıcının bloglarını getir
  getAnonPosts: (session) => {
    const params = new URLSearchParams({ anon: 'true', session });
    return apiRequest(`blogs?${params}`);
  },

  // Tek blog getir
  getById: (id) => apiRequest(`blogs/${id}`),

  // Blog oluştur
  create: (blogData) => apiRequest('blogs', {
    method: 'POST',
    body: JSON.stringify(blogData),
  }),

  // Blog güncelle
  update: (id, blogData) => apiRequest(`blogs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(blogData),
  }),

  // Blog sil
  delete: (id) => apiRequest(`blogs/${id}`, {
    method: 'DELETE',
  }),

// Blog beğen
  like: (id) => apiRequest(`blogs/${id}/like`, {
    method: 'POST',
  }),

  // Yazıya katkı yap
  contribute: (id, contribution) => apiRequest(`blogs/${id}/contribute`, {
    method: 'POST',
    body: JSON.stringify(contribution),
  }),

  // Yazı katkıları getir
  getContributions: (id) => apiRequest(`blogs/${id}/contributions`),
  
  // Katkı düzenle
  updateContribution: (contributionId, data) => apiRequest(`contributions/${contributionId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  // Katkı sil
  deleteContribution: (contributionId) => apiRequest(`contributions/${contributionId}`, {
    method: 'DELETE',
  }),

  // Kullanıcının bloglarını getir
  getUserBlogs: (userId) => apiRequest(`blogs/user/${userId}`),
};

// ==================== Contact API ====================
export const contactAPI = {
  // Mesaj gönder
  send: (formData) => apiRequest('contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  }),

  // Tüm mesajları getir (admin)
  getAll: () => apiRequest('contact?admin=true'),

  // Mesaj sil (admin)
  delete: (id) => apiRequest(`contact/${id}`, {
    method: 'DELETE',
  }),
};

// ==================== Auth API ====================
export const authAPI = {
  // Kayıt ol
  register: (userData) => apiRequest('auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // Giriş yap
  login: (credentials) => apiRequest('auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  // Mevcut kullanıcıyı getir
  getMe: () => apiRequest('auth'),

  // Profil güncelle
  updateProfile: (updateData) => apiRequest('auth/profile', {
    method: 'PUT',
    body: JSON.stringify(updateData),
  }),

  // Çıkış yap
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('drvx_token');
    localStorage.removeItem('user');
    localStorage.removeItem('drvx_user');
    localStorage.removeItem('anon_session'); // Clear anon session too
    return Promise.resolve({ success: true });
  },
};

// ==================== Auth Helper Functions ====================
export const authHelpers = {
  // Token'ı kaydet (multiple keys for compatibility)
  setToken: (token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('drvx_token', token);
  },

  // Token'ı al
  getToken: () => {
    return localStorage.getItem('authToken') || localStorage.getItem('drvx_token');
  },

  // Kullanıcıyı kaydet
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('drvx_user', JSON.stringify(user));
  },

  // Kullanıcıyı al
  getUser: () => {
    const user = localStorage.getItem('user') || localStorage.getItem('drvx_user');
    return user ? JSON.parse(user) : null;
  },

  // Giriş yapmış mı?
  isAuthenticated: () => {
    return !!(localStorage.getItem('authToken') || localStorage.getItem('drvx_token'));
  },

  // Login/Register'dan sonra kaydet
  saveAuth: (response) => {
    // Handle different response formats
    const token = response.token || response.data?.token;
    const user = response.data || response.user;
    
    if (token) {
      authHelpers.setToken(token);
    }
    if (user) {
      authHelpers.setUser(user);
    }
  },
};

export default {
  healthAPI,
  blogAPI,
  contactAPI,
  authAPI,
  authHelpers,
};
