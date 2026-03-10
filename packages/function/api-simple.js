// 简化版离线 API 服务
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3001;

app.use(express.json());

// 初始化数据库
const db = new sqlite3.Database('./data/opencode.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT,
    role TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: 'offline',
    timestamp: new Date().toISOString(),
    services: {
      database: 'sqlite',
      api: 'running'
    }
  });
});

// 模拟 AI 响应
app.post('/api/chat/completions', (req, res) => {
  const { messages } = req.body;

  // 保存用户消息
  const userMessage = messages[messages.length - 1];
  db.run(
    'INSERT INTO messages (content, role) VALUES (?, ?)',
    [userMessage.content, userMessage.role],
    (err) => {
      if (err) console.error('保存消息失败:', err);
    }
  );

  // 模拟 AI 回复
  const aiResponse = {
    id: Date.now().toString(),
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: 'local-model',
    choices: [{
      index: 0,
      message: {
        role: 'assistant',
        content: `我收到你的消息: "${userMessage.content}"\n\n这是一个本地模拟的 AI 回复。在真正的离线环境中，你会配置本地的 AI 模型（如 Ollama）来提供响应服务。\n\n当前时间: ${new Date().toLocaleString()}`,
        tool_calls: null
      },
      finish_reason: 'stop'
    }]
  };

  res.json(aiResponse);
});

// 获取消息历史
app.get('/api/messages', (req, res) => {
  db.all('SELECT * FROM messages ORDER BY timestamp DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: '获取消息失败' });
    }
    res.json({ messages: rows });
  });
});

// 系统信息
app.get('/api/info', (req, res) => {
  res.json({
    name: 'OpenCode Offline',
    version: '1.0.0',
    mode: 'offline',
    features: [
      '本地 AI 模拟',
      'SQLite 数据库',
      '文件存储',
      '会话管理'
    ],
    endpoints: {
      health: '/api/health',
      chat: '/api/chat/completions',
      messages: '/api/messages',
      info: '/api/info'
    }
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 OpenCode Simple API running on http://0.0.0.0:${port}`);
  console.log(`📱 Web应用: http://localhost:3000`);
  console.log(`💬 API文档: http://localhost:3001/api/info`);
});