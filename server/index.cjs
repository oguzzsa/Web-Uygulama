const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ============ IN-MEMORY DATABASE (Sync with Netlify) ============
let posts = [
  {
    id: 'demo-anon',
    title: 'Demo Anonim Yazı 👤',
    content: 'Bu demo anonim yazı otomatik oluşturuldu. DRVx\'te anonim yazılarla özgürce paylaş!',
    category: 'Düşünce',
    tags: ['demo', 'anonim'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    author: 'Anonim Ziyaretçi',
    authorId: 'demo_session',
    isAnonymous: true,
    likes: 1,
    views: 10,
    date: new Date().toISOString(),
    readTime: '1 min read'
  }
];

let users = [
  {
    id: '1',
    username: 'oguz',
    email: 'oguz@example.com',
    passwordHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', // admin123
    name: 'Oğuz Sarı',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Oğuz+Sarı&background=6366f1&color=fff',
    createdAt: '2026-01-15T10:00:00.000Z'
  }
];

let contacts = [];
let messages = [];

// JWT_SECRET (sync with Netlify)
const JWT_SECRET = 'drvx-super-secret-key-change-in-production';

// ============ HELPERS (Exact Netlify match) ============
const parseBody = (body) => {
  try { return JSON.parse(body); } catch { return null; }
};

const generateId = () => crypto.randomBytes(8).toString('hex');

const verifyToken = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, payloadB64, signature] = parts;
    const expectedSig = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${payloadB64}`).digest('base64url');
    if (signature !== expectedSig) return null;
    return JSON.parse(Buffer.from(payloadB64, 'base64url').toString());
  } catch { return null; }
};

const getAnonSession = (headers) => headers['x-anon-session'] || headers['X-Anon-Session'];

const verifyOwnership = (post, anonSession, currentUser) => {
  if (post.isAnonymous) return post.authorId === anonSession;
  return currentUser && currentUser.id === post.authorId;
};

// Auth middleware
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  req.user = authHeader && authHeader.startsWith('Bearer ') ? verifyToken(authHeader.substring(7)) : null;
  next();
};

// ============ HEALTH ============
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    service: 'DRVX Local API',
    version: '1.0.0',
    endpoints: { blogs: '/api/blogs', auth: '/api/auth', contact: '/api/contact' },
    timestamp: new Date().toISOString()
  });
});

// ============ BLOGS CRUD (Exact Netlify sync) ============
app.get('/api/blogs', (req, res) => {
  const { anon, session } = req.query;
  let filteredPosts = posts;

  // Anon user's posts filter
  if (anon === 'true' && session) {
    filteredPosts = posts.filter(p => p.isAnonymous && p.authorId === session);
  }

  const result = filteredPosts.map(post => ({
    ...post,
    excerpt: post.content.substring(0, 160) + '...',
    readTime: Math.ceil(post.content.length / 1000) + ' min read',
    formattedDate: new Date(post.date).toLocaleDateString('tr-TR')
  }));

  res.json({ success: true, count: result.length, data: result });
});

app.get('/api/blogs/:id', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  
  post.views = (post.views || 0) + 1;
  res.json({ success: true, data: post });
});

app.post('/api/blogs', (req, res) => {
  const blogData = req.body;
  if (!blogData.title || !blogData.content) {
    return res.status(400).json({ success: false, error: 'Başlık ve içerik zorunludur' });
  }

  const anonSession = getAnonSession(req.headers);
  const authorId = anonSession || (req.user ? req.user.id : generateId());
  const isAnonymous = !req.user || blogData.isAnonymous === true;

  const newPost = {
    id: generateId(),
    ...blogData,
    tags: blogData.tags || [],
    author: isAnonymous ? 'Anonim Ziyaretçi' : (req.user?.name || 'Kullanıcı'),
    authorId,
    isAnonymous,
    likes: 0,
    views: 0,
    date: new Date().toISOString()
  };

  posts.unshift(newPost);
  console.log('📝 Yeni yazı:', newPost.id);
  
  res.status(201).json({ success: true, data: newPost });
});

app.put('/api/blogs/:id', authenticate, (req, res) => {
  const id = req.params.id;
  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });

  const anonSession = getAnonSession(req.headers);
  if (!verifyOwnership(post, anonSession, req.user)) {
    return res.status(403).json({ success: false, error: 'Düzenleme yetkiniz yok' });
  }

  Object.assign(post, req.body);
  post.date = new Date().toISOString();

  res.json({ success: true, data: post });
});

app.delete('/api/blogs/:id', authenticate, (req, res) => {
  const id = req.params.id;
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });

  const anonSession = getAnonSession(req.headers);
  const post = posts[postIndex];
  if (!verifyOwnership(post, anonSession, req.user)) {
    return res.status(403).json({ success: false, error: 'Silme yetkiniz yok' });
  }

  posts.splice(postIndex, 1);
  res.json({ success: true, message: 'Yazı silindi' });
});

app.post('/api/blogs/:id/like', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  post.likes = (post.likes || 0) + 1;
  res.json({ success: true, likes: post.likes });
});

// ===== CONTRIBUTION ENDPOINT =====
app.post('/api/blogs/:id/contribute', authenticate, (req, res) => {
  const id = req.params.id;
  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });

  const anonSession = getAnonSession(req.headers);
  const contributorId = anonSession || (req.user ? req.user.id : generateId());
  const contributorName = req.user?.name || 'Anonim Katkı';
  
  const contribution = {
    id: generateId(),
    title: req.body.title,
    content: req.body.content,
    contributorId,
    contributorName,
    date: new Date().toISOString()
  };

  if (!post.contributions) post.contributions = [];
  post.contributions.push(contribution);

  console.log('🧬 Yeni katkı:', contribution.id, 'Post:', id);
  
  res.json({ success: true, contribution, data: post });
});

app.put('/api/contributions/:contributionId', authenticate, (req, res) => {
  const { contributionId } = req.params;
  const post = posts.find(p => p.contributions && p.contributions.some(c => c.id === contributionId));
  if (!post) return res.status(404).json({ success: false, error: 'Katkı bulunamadı' });
  
  const contribution = post.contributions.find(c => c.id === contributionId);
  const anonSession = getAnonSession(req.headers);
  
  if (contribution.contributorId !== anonSession && (!req.user || contribution.contributorId !== req.user.id)) {
    return res.status(403).json({ success: false, error: 'Düzenleme yetkiniz yok' });
  }

  Object.assign(contribution, req.body);
  contribution.date = new Date().toISOString();
  
  res.json({ success: true, contribution });
});

app.delete('/api/contributions/:contributionId', authenticate, (req, res) => {
  const { contributionId } = req.params;
  const post = posts.find(p => p.contributions && p.contributions.some(c => c.id === contributionId));
  if (!post) return res.status(404).json({ success: false, error: 'Katkı bulunamadı' });
  
  const contributionIndex = post.contributions.findIndex(c => c.id === contributionId);
  const anonSession = getAnonSession(req.headers);
  
  if (post.contributions[contributionIndex].contributorId !== anonSession && (!req.user || post.contributions[contributionIndex].contributorId !== req.user.id)) {
    return res.status(403).json({ success: false, error: 'Silme yetkiniz yok' });
  }
  
  post.contributions.splice(contributionIndex, 1);
  res.json({ success: true, message: 'Katkı silindi' });
});

app.get('/api/blogs/:id/contributions', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  res.json({ success: true, contributions: post.contributions || [] });
});

// ============ AUTH (minimal for anon focus) ============
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && crypto.createHash('sha256').update(password).digest('hex') === u.passwordHash);
  if (!user) return res.status(401).json({ success: false, error: 'Hatalı kimlik' });
  
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64url');
  const signature = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${payload}`).digest('base64url');
  const token = `${header}.${payload}.${signature}`;
  
  const { passwordHash, ...safeUser } = user;
  res.json({ success: true, token, data: safeUser });
});

app.post('/api/auth/register', (req, res) => {
  // Simplified - focus on anon
  res.status(201).json({ success: true, message: 'Kayıt başarılı (anonim odak)' });
});

// ============ CONTACT ============
app.post('/api/contact', (req, res) => {
  contacts.push({ ...req.body, id: generateId(), createdAt: new Date().toISOString() });
  res.json({ success: true, message: 'Mesaj gönderildi' });
});

// ============ START SERVER ============
app.listen(PORT, () => {
  console.log(`🚀 DRVx Local Backend: http://localhost:${PORT}/api/health`);
  console.log(`📱 Frontend Proxy: http://localhost:5173/anonimyazı`);
  console.log(`🔑 Demo: oguz@example.com / admin123`);
});

