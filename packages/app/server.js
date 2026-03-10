// 简单的 Node.js 服务器，用于生产环境部署
const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 3000;

// 中间件
app.use(express.static(path.join(__dirname, 'dist')));
app.use(express.json());

// API 路由（可选）
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'OpenCode Web API is running' });
});

// 所有其他请求返回 index.html（支持前端路由）
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({ error: 'Page not found' });
  }
});

// 启动服务器
app.listen(port, '0.0.0.0', () => {
  console.log(`OpenCode Web server running on http://0.0.0.0:${port}`);
  console.log(`Local: http://localhost:${port}`);
  console.log(`Network: http://${require('os').hostname()}:${port}`);
});