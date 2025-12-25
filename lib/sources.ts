import { NewsItem } from '../types';

// Mock新闻数据，用于测试
export async function fetchNews(): Promise<NewsItem[]> {
  // 模拟API请求延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return [
    {
      title: '某公司因财务造假被证监会立案调查',
      source: '证监会',
      content: '近日，证监会对某上市公司涉嫌财务造假行为立案调查，目前案件正在进一步调查中。',
      url: 'https://example.com/news1',
      published_at: new Date(Date.now() - 3600000)
    },
    {
      title: '市场监管总局发布关于加强资本市场监管的通知',
      source: '交易所',
      content: '为维护资本市场秩序，保护投资者利益，市场监管总局发布通知，加强对上市公司的监管力度。',
      url: 'https://example.com/news2',
      published_at: new Date(Date.now() - 7200000)
    },
    {
      title: '某科技公司业绩大幅增长，股价创历史新高',
      source: '财联社',
      content: '今日，某科技公司发布财报显示，一季度业绩同比增长50%，股价应声上涨，创历史新高。',
      url: 'https://example.com/news3',
      published_at: new Date(Date.now() - 10800000)
    },
    {
      title: '某上市公司收到监管函，要求说明关联交易情况',
      source: '证券时报',
      content: '近日，某上市公司收到交易所监管函，要求公司说明近期发生的关联交易情况。',
      url: 'https://example.com/news4',
      published_at: new Date(Date.now() - 14400000)
    },
    {
      title: '大盘震荡上行，科技板块领涨',
      source: '新浪财经',
      content: '今日A股市场震荡上行，科技板块表现强势，领涨两市。',
      url: 'https://example.com/news5',
      published_at: new Date(Date.now() - 18000000)
    },
    {
      title: '某公司高管集体减持股份',
      source: '东方财富',
      content: '某上市公司公告显示，公司高管近期集体减持公司股份，引发市场关注。',
      url: 'https://example.com/news6',
      published_at: new Date(Date.now() - 21600000)
    },
    {
      title: '证监会：严厉打击内幕交易行为',
      source: '证监会',
      content: '证监会今日表示，将继续严厉打击内幕交易行为，维护资本市场公平秩序。',
      url: 'https://example.com/news7',
      published_at: new Date(Date.now() - 25200000)
    },
    {
      title: '某公司发布利好消息，股价涨停',
      source: '雪球',
      content: '某公司今日发布重大利好消息，股价开盘即涨停，截至收盘仍未打开。',
      url: 'https://example.com/news8',
      published_at: new Date(Date.now() - 28800000)
    }
  ];
}
