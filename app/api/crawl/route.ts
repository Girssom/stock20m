import { NextResponse } from 'next/server';
import { fetchNews } from '../../../lib/sources';
import { scoreNewsBatch } from '../../../lib/analyzer';
import { saveNewsBatch } from '../../../lib/db';

export async function GET() {
  try {
    // 1. 获取新闻数据
    const newsList = await fetchNews();
    
    // 2. 计算新闻分数
    const scoredNews = scoreNewsBatch(newsList);
    
    // 3. 将结果写入数据库
    const savedCount = await saveNewsBatch(scoredNews);
    
    // 4. 返回响应
    return NextResponse.json({
      success: true,
      count: savedCount,
      message: `成功处理并保存了${savedCount}条新闻`
    });
  } catch (error) {
    console.error('爬虫API执行失败:', error);
    return NextResponse.json(
      {
        success: false,
        message: '爬虫API执行失败',
        error: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    );
  }
}
