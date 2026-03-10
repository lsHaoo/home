// 离线版 OpenCode API 服务
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const redis = require('redis');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3001;

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// 确保 uploads 目录存在
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// 文件上传配置
const upload = multer({ dest: uploadsDir });

// 初始化 SQLite 数据库
const dbPath = path.join(__dirname, '../data/opencode.db');
const db = new sqlite3.Database(dbPath);

// 创建表
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      data TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS files (
      id TEXT PRIMARY KEY,
      filename TEXT,
      path TEXT,
      size INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// 初始化 Redis 客户端
const redisClient = redis.createClient({
  url: 'redis://localhost:6379'
});

redisClient.on('error', (err) => {
  console.error('Redis Client Error:', err);
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: 'offline',
    timestamp: new Date().toISOString()
  });
});

// AI 代理服务（连接本地 Ollama）
app.post('/api/chat/completions', async (req, res) => {
  try {
    const { messages, model = 'llama2' } = req.body;

    // 调用本地 Ollama API
    const response = await fetch('http://localhost:5000/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer local-token'
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error('AI service error');
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error('AI API Error:', error);
    res.status(500).json({
      error: 'AI service unavailable',
      details: error.message
    });
  }
});

// 文件上传
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const file = {
    id: Date.now().toString(),
    filename: req.file.originalname,
    path: req.file.path,
    size: req.file.size,
    uploadedAt: new Date().toISOString()
  };

  // 保存到数据库
  db.run(
    'INSERT INTO files (id, filename, path, size) VALUES (?, ?, ?, ?)',
    [file.id, file.filename, file.path, file.size],
    function(err) {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Failed to save file' });
      }

      res.json({
        success: true,
        file: {
          id: file.id,
          filename: file.filename,
          size: file.size,
          url: `/uploads/${file.filename}`
        }
      });
    }
  );
});

// 文件列表
app.get('/api/files', (req, res) => {
  db.all('SELECT id, filename, size, created_at FROM files ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to fetch files' });
    }

    res.json({ files: rows });
  });
});

// 会话管理
app.post('/api/sessions', (req, res) => {
  const { id, data } = req.body;

  db.run(
    'INSERT OR REPLACE INTO sessions (id, data) VALUES (?, ?)',
    [id, JSON.stringify(data)],
    function(err) {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Failed to save session' });
      }

      res.json({ success: true, sessionId: id });
    }
  );
});

app.get('/api/sessions/:id', (req, res) => {
  const sessionId = req.params.id;

  db.get('SELECT data FROM sessions WHERE id = ?', [sessionId], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to fetch session' });
    }

    if (!row) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({ data: JSON.parse(row.data) });
  });
});

// 启动服务器
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 OpenCode Offline API running on http://0.0.0.0:${port}`);
  console.log('✅ Services:');
  console.log('   - API: http://localhost:3001');
  console.log('   - AI: http://localhost:11434 (Ollama)');
  console.log('   - AI API: http://localhost:5000');
  console.log('   - Database: SQLite');
  console.log('   - Cache: Redis');
  console.log('   - Storage: Local files');
});