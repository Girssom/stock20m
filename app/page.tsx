'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown, Minus, Search, X } from 'lucide-react';
import { DatabaseNews } from '../types';

export default function Home() {
  const [newsList, setNewsList] = useState<DatabaseNews[]>([]);
  const [filteredNews, setFilteredNews] = useState<DatabaseNews[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [highRiskCount, setHighRiskCount] = useState(0);
  const [systemStatus, setSystemStatus] = useState<'ok' | 'warning' | 'error'>('ok');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // 获取最新新闻数据
  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/logs?limit=50');
      const data = await response.json();
      if (data.success) {
        setNewsList(data.data);
        setFilteredNews(data.data);
        // 计算高风险新闻数量
        const highRisk = data.data.filter((news: DatabaseNews) => news.score < 40).length;
        setHighRiskCount(highRisk);
        setSystemStatus(highRisk > 10 ? 'warning' : 'ok');
      }
    } catch (error) {
      console.error('获取新闻数据失败:', error);
      setSystemStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // 搜索新闻
  const handleSearch = () => {
    if (!searchKeyword.trim()) {
      setFilteredNews(newsList);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const keyword = searchKeyword.toLowerCase();
    const filtered = newsList.filter(news => 
      news.title.toLowerCase().includes(keyword) ||
      (news.content && news.content.toLowerCase().includes(keyword))
    );
    setFilteredNews(filtered);
  };

  // 清除搜索
  const handleClearSearch = () => {
    setSearchKeyword('');
    setFilteredNews(newsList);
    setIsSearching(false);
  };

  // 处理搜索输入
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value);
  };

  // 处理搜索提交
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  // 手动刷新数据
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      // 调用爬虫API获取最新数据
      const crawlResponse = await fetch('/api/crawl');
      const crawlData = await crawlResponse.json();
      if (crawlData.success) {
        // 重新获取数据
        await fetchNews();
      }
    } catch (error) {
      console.error('刷新数据失败:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // 初始化时获取数据
  useEffect(() => {
    fetchNews();
  }, []);

  // 获取分数颜色
  const getScoreColor = (score: number) => {
    if (score > 60) return 'text-green-600';
    if (score < 40) return 'text-red-600';
    return 'text-gray-600';
  };

  // 获取情感级别图标
  const getSentimentIcon = (level: string) => {
    switch (level) {
      case 'positive':
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'negative':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <Minus className="w-5 h-5 text-gray-500" />;
    }
  };

  // 获取系统状态图标
  const getSystemStatusIcon = () => {
    switch (systemStatus) {
      case 'ok':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">A股舆情风控控制台</h1>
          <p className="text-gray-600 mt-2">实时监控A股市场舆情风险</p>
        </header>

        {/* 概览卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">今日高风险数量</p>
                <h3 className="text-2xl font-bold text-red-600 mt-1">{highRiskCount}</h3>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">系统状态</p>
                <div className="flex items-center mt-1">
                  {getSystemStatusIcon()}
                  <h3 className="text-2xl font-bold ml-2">
                    {systemStatus === 'ok' ? '正常' : systemStatus === 'warning' ? '警告' : '错误'}
                  </h3>
                </div>
              </div>
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                {systemStatus === 'ok' ? 'OK' : systemStatus === 'warning' ? '!' : '×'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">最近更新</p>
                <div className="flex items-center mt-1">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <h3 className="text-2xl font-bold ml-2">
                    {newsList.length > 0 ? new Date(newsList[0].created_at).toLocaleTimeString() : '--:--'}
                  </h3>
                </div>
              </div>
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Clock className="w-4 h-4 text-blue-500" />
              </div>
            </div>
          </div>
        </div>

        {/* 操作栏 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">最新舆情</h2>
            {isSearching && (
              <p className="text-sm text-gray-500 mt-1">
                搜索结果: {filteredNews.length} 条
              </p>
            )}
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-0 flex-1">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="搜索关键词..."
                  value={searchKeyword}
                  onChange={handleSearchInputChange}
                  className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
              {searchKeyword && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                搜索
              </button>
            </form>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              手动刷新
            </button>
          </div>
        </div>

        {/* 舆情流 */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">加载中...</p>
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="p-8 text-center">
              {isSearching ? (
                <>
                  <p className="text-gray-600">未找到匹配的舆情数据</p>
                  <button
                    onClick={handleClearSearch}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    清除搜索
                  </button>
                </>
              ) : (
                <>
                  <p className="text-gray-600">暂无舆情数据</p>
                  <button
                    onClick={handleRefresh}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    手动获取数据
                  </button>
                </>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {filteredNews.map((news) => (
                <li key={news.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-2">
                        <a
                          href={news.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2"
                        >
                          {news.title}
                        </a>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <span className="font-medium">来源:</span>
                          {news.source}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="font-medium">发布:</span>
                          {new Date(news.published_at || news.created_at).toLocaleString()}
                        </span>
                        {news.tags.length > 0 && (
                          <div className="flex items-center gap-1 flex-wrap">
                            <span className="font-medium">标签:</span>
                            {news.tags.map((tag, index) => (
                              <span key={index} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`flex items-center gap-1 font-bold text-xl ${getScoreColor(news.score)}`}>
                        {getSentimentIcon(news.level)}
                        {news.score}
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${news.level === 'positive' ? 'bg-green-100 text-green-700' : news.level === 'negative' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                        {news.level === 'positive' ? '正面' : news.level === 'negative' ? '负面' : '中性'}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
