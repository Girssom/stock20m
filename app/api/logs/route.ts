import { NextResponse } from 'next/server';
import { getLatestNews, getNewsByLevel, getHighRiskNews } from '../../../lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // 解析查询参数
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const level = searchParams.get('level');
    const highRisk = searchParams.get('highRisk') === 'true';
    
    let news;
    
    // 根据参数获取不同类型的新闻
    if (highRisk) {
      // 获取高风险新闻
      news = await getHighRiskNews(40, limit);
    } else if (level && ['positive', 'neutral', 'negative'].includes(level)) {
      // 获取特定情感级别的新闻
      news = await getNewsByLevel(level, limit);
    } else {
      // 获取最新新闻
      news = await getLatestNews(limit);
    }
    
    return NextResponse.json({
      success: true,
      count: news.length,
      data: news
    });
  } catch (error) {
    console.error('获取新闻数据失败:', error);
    return NextResponse.json(
      {
        success: false,
        message: '获取新闻数据失败',
        error: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    );
  }
}
