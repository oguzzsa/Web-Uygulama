import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import serverless from 'serverless-http';

const app = express();
app.use(cors());
app.use(express.json());

// ==================== IN-MEMORY DATABASE ====================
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
    passwordHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
    name: 'Oğuz Sarı',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Oğuz+Sarı&background=6366f1&color=fff',
    createdAt: '2026-01-15T10:00:00.000Z'
  }
];

let contacts = [];

// ==================== HELPERS ====================
const generateId = () => crypto.randomBytes(8).toString('hex');
const parseBody = (body) => { try { return JSON.parse(body); } catch { return null; } };
const JWT_SECRET = 'drvx-super-secret-key-change-in-production';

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

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  req.user = authHeader && authHeader.startsWith('Bearer ') ? verifyToken(authHeader.substring(7)) : null;
  next();
};

// ==================== HEALTH ====================
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Backend çalışıyor' });
});

// ==================== BLOGS CRUD ====================
app.get('/blogs', (req, res) => {
  const { anon, session } = req.query;
  let filteredPosts = posts;
  if (anon === 'true' && session) filteredPosts = posts.filter(p => p.isAnonymous && p.authorId === session);
  const result = filteredPosts.map(post => ({
    ...post,
    excerpt: post.content.substring(0, 160) + '...',
    readTime: Math.ceil(post.content.length / 1000) + ' min read',
    formattedDate: new Date(post.date).toLocaleDateString('tr-TR')
  }));
  res.json({ success: true, count: result.length, data: result });
});

app.get('/blogs/:id', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  post.views = (post.views || 0) + 1;
  res.json({ success: true, data: post });
});

app.post('/blogs', (req, res) => {
  const blogData = req.body;
  if (!blogData.title || !blogData.content) return res.status(400).json({ success: false, error: 'Başlık ve içerik zorunludur' });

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
  res.status(201).json({ success: true, data: newPost });
});

app.put('/blogs/:id', authenticate, (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  const anonSession = getAnonSession(req.headers);
  if (!verifyOwnership(post, anonSession, req.user)) return res.status(403).json({ success: false, error: 'Düzenleme yetkiniz yok' });
  Object.assign(post, req.body);
  post.date = new Date().toISOString();
  res.json({ success: true, data: post });
});

app.delete('/blogs/:id', authenticate, (req, res) => {
  const postIndex = posts.findIndex(p => p.id === req.params.id);
  if (postIndex === -1) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  const anonSession = getAnonSession(req.headers);
  const post = posts[postIndex];
  if (!verifyOwnership(post, anonSession, req.user)) return res.status(403).json({ success: false, error: 'Silme yetkiniz yok' });
  posts.splice(postIndex, 1);
  res.json({ success: true, message: 'Yazı silindi' });
});

app.post('/blogs/:id/like', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, error: 'Yazı bulunamadı' });
  post.likes = (post.likes || 0) + 1;
  res.json({ success: true, likes: post.likes });
});

// ==================== AUTH ====================
app.post('/auth/login', (req, res) => {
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

app.post('/auth/register', (req, res) => {
  res.status(201).json({ success: true, message: 'Kayıt başarılı (anonim odak)' });
});

// ==================== CONTACT ====================
app.post('/contact', (req, res) => {
  contacts.push({ ...req.body, id: generateId(), createdAt: new Date().toISOString() });
  res.json({ success: true, message: 'Mesaj gönderildi' });
});

// ==================== LOCAL TEST ====================
if (process.env.NODE_ENV === 'development') {
  const PORT = 3001;
  app.listen(PORT, () => {
    console.log(`🚀 Backend running locally on http://localhost:${PORT}`);
  });
}

// ==================== SERVERLESS EXPORT ====================
export const handler = serverless(app);