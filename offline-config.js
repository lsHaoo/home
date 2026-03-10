// 离线环境配置
module.exports = {
  // 数据库配置
  database: {
    url: 'sqlite:./data/opencode.db',
    type: 'sqlite'
  },

  // Redis 配置
  redis: {
    url: 'redis://localhost:6379',
    password: null,
    db: 0
  },

  // AI 服务配置
  ai: {
    provider: 'ollama',
    endpoint: 'http://localhost:5000',
    model: 'llama2',
    maxTokens: 2000,
    temperature: 0.7
  },

  // 文件存储配置
  storage: {
    type: 'local',
    path: './uploads',
    maxFileSize: 10485760 // 10MB
  },

  // 安全配置
  security: {
    secretKey: 'opencode-offline-secret',
    cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }
  },

  // 日志配置
  logging: {
    level: 'info',
    file: './logs/api.log'
  },

  // API 配置
  api: {
    prefix: '/api',
    version: 'v1',
    timeout: 30000
  }
};