import { NewsItem, ScoredNews, SentimentLevel, ScoreConfig } from '../types';

export const defaultConfig: ScoreConfig = {
  tier1Keywords: [
    '立案调查', '监管函', '处罚', '退市', '违规', 
    '造假', '欺诈', '内幕交易', '操纵市场', '警示函'
  ],
  tier2Keywords: [
    '大跌', '跌停', '巨额亏损', '退市风险', '业绩下滑', 
    '高管减持', '债务违约', '诉讼', '利空', '资金流出'
  ],
  sourceWeights: {
    '证监会': 1.5,
    '交易所': 1.4,
    '财联社': 1.2,
    '证券时报': 1.2,
    '上海证券报': 1.2,
    '中国证券报': 1.2,
    '证券日报': 1.1,
    '经济观察报': 1.1,
    '第一财经': 1.1,
    '新浪财经': 1.0,
    '网易财经': 1.0,
    '腾讯财经': 1.0,
    '雪球': 0.9,
    '东方财富': 0.9
  }
};

export function calculateImpactScore(news: NewsItem, config: ScoreConfig = defaultConfig): ScoredNews {
  let score = 50; // 初始中性分
  const tags: string[] = [];
  const text = `${news.title} ${news.content || ''}`.toLowerCase();
  
  // Tier 1关键词匹配（监管/立案等）
  const tier1Match = config.tier1Keywords.some(keyword => 
    text.includes(keyword.toLowerCase())
  );
  
  // Tier 2关键词匹配（大跌/流出等）
  const tier2Match = config.tier2Keywords.some(keyword => 
    text.includes(keyword.toLowerCase())
  );
  
  if (tier1Match) {
    score -= 30;
    tags.push('监管风险');
  }
  
  if (tier2Match) {
    score -= 15;
    tags.push('市场风险');
  }
  
  // 来源加权（权威来源权重更高）
  const weight = config.sourceWeights[news.source] || 1.0;
  score = Math.max(0, Math.min(100, score * weight));
  
  // 情感级别判定
  const level: SentimentLevel = score > 60 ? 'positive' : score < 40 ? 'negative' : 'neutral';
  
  // 添加分数相关标签
  if (score < 20) tags.push('高风险');
  else if (score < 40) tags.push('中风险');
  else if (score > 80) tags.push('低风险');
  
  return {
    ...news,
    score: Math.round(score),
    level,
    tags,
    created_at: new Date()
  };
}

export function scoreNewsBatch(newsList: NewsItem[], config: ScoreConfig = defaultConfig): ScoredNews[] {
  return newsList.map(news => calculateImpactScore(news, config));
}
