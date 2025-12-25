-- 创建舆情日志表
CREATE TABLE IF NOT EXISTS sentiment_logs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  source VARCHAR(100) NOT NULL,
  score INTEGER NOT NULL,
  level VARCHAR(20) NOT NULL,
  tags JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL,
  published_at TIMESTAMP WITH TIME ZONE,
  content TEXT,
  url VARCHAR(500) NOT NULL
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_sentiment_logs_created_at ON sentiment_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sentiment_logs_level ON sentiment_logs(level);
CREATE INDEX IF NOT EXISTS idx_sentiment_logs_score ON sentiment_logs(score);
CREATE INDEX IF NOT EXISTS idx_sentiment_logs_source ON sentiment_logs(source);
