import { sql } from '@vercel/postgres';
import { ScoredNews, DatabaseNews } from '../types';

// 批量保存新闻到数据库
export async function saveNewsBatch(newsList: ScoredNews[]): Promise<number> {
  if (newsList.length === 0) return 0;

  try {
    const values = newsList.map(() => 
      `(${sql.placeholder()}, ${sql.placeholder()}, ${sql.placeholder()}, ${sql.placeholder()}, ${sql.placeholder()}, ${sql.placeholder()})`
    ).join(',');

    const params = newsList.flatMap(news => [
      news.title,
      news.source,
      news.score,
      news.level,
      JSON.stringify(news.tags),
      news.created_at
    ]);

    const result = await sql`
      INSERT INTO sentiment_logs (
        title, source, score, level, tags, created_at
      ) VALUES ${sql.raw(values)}
    `;

    return result.rowCount || 0;
  } catch (error) {
    console.error('批量保存新闻失败:', error);
    throw error;
  }
}

// 获取最新的新闻
export async function getLatestNews(limit: number = 50): Promise<DatabaseNews[]> {
  try {
    const result = await sql`
      SELECT * FROM sentiment_logs
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;

    return result.rows.map(row => ({
      ...row,
      published_at: row.published_at ? new Date(row.published_at) : undefined,
      created_at: new Date(row.created_at)
    }));
  } catch (error) {
    console.error('获取最新新闻失败:', error);
    throw error;
  }
}

// 根据情感级别获取新闻
export async function getNewsByLevel(level: string, limit: number = 50): Promise<DatabaseNews[]> {
  try {
    const result = await sql`
      SELECT * FROM sentiment_logs
      WHERE level = ${level}
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;

    return result.rows.map(row => ({
      ...row,
      published_at: row.published_at ? new Date(row.published_at) : undefined,
      created_at: new Date(row.created_at)
    }));
  } catch (error) {
    console.error('根据情感级别获取新闻失败:', error);
    throw error;
  }
}

// 获取高风险新闻（分数低于阈值）
export async function getHighRiskNews(threshold: number = 40, limit: number = 50): Promise<DatabaseNews[]> {
  try {
    const result = await sql`
      SELECT * FROM sentiment_logs
      WHERE score < ${threshold}
      ORDER BY score ASC, created_at DESC
      LIMIT ${limit}
    `;

    return result.rows.map(row => ({
      ...row,
      published_at: row.published_at ? new Date(row.published_at) : undefined,
      created_at: new Date(row.created_at)
    }));
  } catch (error) {
    console.error('获取高风险新闻失败:', error);
    throw error;
  }
}

// 获取新闻总数
export async function getNewsCount(): Promise<number> {
  try {
    const result = await sql`SELECT COUNT(*) as count FROM sentiment_logs`;
    return parseInt(result.rows[0].count, 10);
  } catch (error) {
    console.error('获取新闻总数失败:', error);
    throw error;
  }
}
