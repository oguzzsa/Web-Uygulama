import express from 'express'
import cors from 'cors'
import crypto from 'crypto'
import serverless from 'serverless-http'

const app = express()

app.use(cors())
app.use(express.json())

// ================= DATABASE (IN MEMORY) =================
let posts = [
  {
    id: 'demo-anon',
    title: 'Demo Anonim Yazı 👤',
    content: "Bu demo anonim yazı otomatik oluşturuldu. DRVx'te anonim yazılarla özgürce paylaş!",
    category: 'Düşünce',
    tags: ['demo', 'anonim'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    author: 'Anonim Ziyaretçi',
    authorId: 'demo_session',
    isAnonymous: true,
    likes: 1,
    views: 10,
    date: new Date().toISOString()
  }
]

let users = [
  {
    id: '1',
    username: 'oguz',
    email: 'oguz@example.com',
    passwordHash:
      '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
    name: 'Oğuz Sarı',
    role: 'admin'
  }
]

let contacts = []

// ================= HELPERS =================
const generateId = () => crypto.randomBytes(8).toString('hex')

const JWT_SECRET = 'drvx-secret-key'

const verifyToken = (token) => {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [header, payload, signature] = parts

    const expectedSig = crypto
      .createHmac('sha256', JWT_SECRET)
      .update(`${header}.${payload}`)
      .digest('base64url')

    if (signature !== expectedSig) return null

    return JSON.parse(Buffer.from(payload, 'base64url').toString())
  } catch {
    return null
  }
}

const getAnonSession = (headers) =>
  headers['x-anon-session'] || headers['X-Anon-Session']

// ================= AUTH MIDDLEWARE =================
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7)
    req.user = verifyToken(token)
  } else {
    req.user = null
  }

  next()
}

// ================= HEALTH =================
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Backend çalışıyor',
    time: new Date().toISOString()
  })
})

// ================= BLOGS =================
app.get('/api/blogs', (req, res) => {
  const { anon, session } = req.query

  let filteredPosts = posts

  if (anon === 'true' && session) {
    filteredPosts = posts.filter(
      (p) => p.isAnonymous && p.authorId === session
    )
  }

  const result = filteredPosts.map((post) => ({
    ...post,
    excerpt: post.content.substring(0, 160) + '...',
    readTime: Math.ceil(post.content.length / 1000) + ' min read'
  }))

  res.json({
    success: true,
    count: result.length,
    data: result
  })
})

app.get('/api/blogs/:id', (req, res) => {
  const post = posts.find((p) => p.id === req.params.id)

  if (!post) {
    return res.status(404).json({
      success: false,
      error: 'Yazı bulunamadı'
    })
  }

  post.views = (post.views || 0) + 1

  res.json({
    success: true,
    data: post
  })
})

app.post('/api/blogs', (req, res) => {
  const blogData = req.body

  if (!blogData.title || !blogData.content) {
    return res.status(400).json({
      success: false,
      error: 'Başlık ve içerik zorunlu'
    })
  }

  const anonSession = getAnonSession(req.headers)

  const newPost = {
    id: generateId(),
    ...blogData,
    author: blogData.isAnonymous ? 'Anonim Ziyaretçi' : 'Kullanıcı',
    authorId: anonSession || generateId(),
    likes: 0,
    views: 0,
    date: new Date().toISOString()
  }

  posts.unshift(newPost)

  res.status(201).json({
    success: true,
    data: newPost
  })
})

app.delete('/api/blogs/:id', authenticate, (req, res) => {
  const index = posts.findIndex((p) => p.id === req.params.id)

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Yazı bulunamadı'
    })
  }

  posts.splice(index, 1)

  res.json({
    success: true,
    message: 'Yazı silindi'
  })
})

// ================= AUTH =================
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body

  const user = users.find(
    (u) =>
      u.email === email &&
      crypto.createHash('sha256').update(password).digest('hex') ===
        u.passwordHash
  )

  if (!user) {
    return res.status(401).json({
      success: false,
      error: 'Hatalı giriş'
    })
  }

  const header = Buffer.from(
    JSON.stringify({ alg: 'HS256', typ: 'JWT' })
  ).toString('base64url')

  const payload = Buffer.from(
    JSON.stringify({ id: user.id, email: user.email })
  ).toString('base64url')

  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${payload}`)
    .digest('base64url')

  const token = `${header}.${payload}.${signature}`

  res.json({
    success: true,
    token
  })
})

// ================= CONTACT =================
app.post('/api/contact', (req, res) => {
  const newContact = {
    id: generateId(),
    ...req.body,
    createdAt: new Date().toISOString()
  }

  contacts.push(newContact)

  res.json({
    success: true,
    message: 'Mesaj gönderildi'
  })
})

// ================= LOCAL DEV =================
if (process.env.NODE_ENV === 'development') {
  const PORT = 3001
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`)
  })
}

// ================= SERVERLESS EXPORT =================
export const handler = serverless(app)

