'use client';

import React, { useState } from 'react';
import { Save, RefreshCw, AlertCircle, Plus, Trash2, Edit2, Check } from 'lucide-react';

interface SearchSource {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
}

const SettingsPage = () => {
  // 初始化关键词列表（使用默认值）
  const [tier1Keywords, setTier1Keywords] = useState<string>('监管, 违规, 处罚, 立案, 调查, 退市, 警示, 风险提示');
  const [tier2Keywords, setTier2Keywords] = useState<string>('跌停, 暴跌, 亏损, 减持, 商誉减值, 债务违约, 业绩下滑');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  // 搜索网站管理
  const [searchSources, setSearchSources] = useState<SearchSource[]>([
    { id: '1', name: '新浪财经', url: 'https://finance.sina.com.cn', enabled: true },
    { id: '2', name: '东方财富', url: 'https://www.eastmoney.com', enabled: true },
    { id: '3', name: '证券时报', url: 'https://www.stcn.com', enabled: true },
  ]);
  
  const [editingSource, setEditingSource] = useState<SearchSource | null>(null);
  const [newSource, setNewSource] = useState<Omit<SearchSource, 'id'>>({ name: '', url: '', enabled: true });
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // 保存配置
  const handleSave = async () => {
    try {
      setIsSaving(true);
      setMessage(null);

      // 将逗号分隔的字符串转换为数组
      const tier1List = tier1Keywords.split(',').map(k => k.trim()).filter(Boolean);
      const tier2List = tier2Keywords.split(',').map(k => k.trim()).filter(Boolean);

      // 这里应该调用API保存配置到数据库
      // 目前只是模拟保存
      await new Promise(resolve => setTimeout(resolve, 1000));

      setMessage({ type: 'success', text: '配置保存成功！' });
    } catch (error) {
      setMessage({ type: 'error', text: '配置保存失败，请重试！' });
      console.error('保存配置失败:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // 重置为默认值
  const handleReset = () => {
    setTier1Keywords('监管, 违规, 处罚, 立案, 调查, 退市, 警示, 风险提示');
    setTier2Keywords('跌停, 暴跌, 亏损, 减持, 商誉减值, 债务违约, 业绩下滑');
    setMessage(null);
  };

  // 搜索网站管理函数
  const handleAddSource = async () => {
    if (!newSource.name.trim() || !newSource.url.trim()) {
      setMessage({ type: 'error', text: '网站名称和URL不能为空！' });
      return;
    }

    try {
      const source: SearchSource = {
        ...newSource,
        id: Date.now().toString(),
      };

      setSearchSources([...searchSources, source]);
      setNewSource({ name: '', url: '', enabled: true });
      setShowAddForm(false);
      setMessage({ type: 'success', text: '搜索网站添加成功！' });
    } catch (error) {
      setMessage({ type: 'error', text: '添加搜索网站失败，请重试！' });
      console.error('添加搜索网站失败:', error);
    }
  };

  const handleEditSource = (source: SearchSource) => {
    setEditingSource(source);
  };

  const handleSaveEdit = async () => {
    if (!editingSource || !editingSource.name.trim() || !editingSource.url.trim()) {
      setMessage({ type: 'error', text: '网站名称和URL不能为空！' });
      return;
    }

    try {
      setSearchSources(searchSources.map(source => 
        source.id === editingSource.id ? editingSource : source
      ));
      setEditingSource(null);
      setMessage({ type: 'success', text: '搜索网站更新成功！' });
    } catch (error) {
      setMessage({ type: 'error', text: '更新搜索网站失败，请重试！' });
      console.error('更新搜索网站失败:', error);
    }
  };

  const handleDeleteSource = async (sourceId: string) => {
    try {
      setSearchSources(searchSources.filter(source => source.id !== sourceId));
      setMessage({ type: 'success', text: '搜索网站删除成功！' });
    } catch (error) {
      setMessage({ type: 'error', text: '删除搜索网站失败，请重试！' });
      console.error('删除搜索网站失败:', error);
    }
  };

  const handleToggleSource = async (sourceId: string) => {
    try {
      setSearchSources(searchSources.map(source => 
        source.id === sourceId ? { ...source, enabled: !source.enabled } : source
      ));
    } catch (error) {
      setMessage({ type: 'error', text: '更新搜索网站状态失败，请重试！' });
      console.error('更新搜索网站状态失败:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingSource(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">系统配置</h1>
      </div>

      {/* 关键词库配置卡片 */}
      <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">关键词库配置</h2>
        <div className="space-y-6">
          {/* Tier 1 关键词 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tier 1 - 监管类关键词（权重高）
            </label>
            <textarea
              placeholder="输入监管类关键词，用逗号分隔"
              className="w-full min-h-[120px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={tier1Keywords}
              onChange={(e) => setTier1Keywords(e.target.value)}
            />
            <p className="text-xs text-gray-500 mt-1">
              示例：监管, 违规, 处罚, 立案, 调查, 退市, 警示, 风险提示
            </p>
          </div>

          {/* Tier 2 关键词 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tier 2 - 市场类关键词（权重中）
            </label>
            <textarea
              placeholder="输入市场类关键词，用逗号分隔"
              className="w-full min-h-[120px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={tier2Keywords}
              onChange={(e) => setTier2Keywords(e.target.value)}
            />
            <p className="text-xs text-gray-500 mt-1">
              示例：跌停, 暴跌, 亏损, 减持, 商誉减值, 债务违约, 业绩下滑
            </p>
          </div>

          {/* 提示信息 */}
          {message && (
            <div className={`flex items-center gap-2 p-3 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
              <AlertCircle size={18} />
              <span>{message.text}</span>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${isSaving ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
            >
              {isSaving ? (
                <>
                  <span className="animate-spin">⟳</span>
                  保存中...
                </>
              ) : (
                <>
                  <Save size={16} />
                  保存配置
                </>
              )}
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors bg-gray-200 hover:bg-gray-300 text-gray-800"
            >
              <RefreshCw size={16} />
              重置默认值
            </button>
          </div>
        </div>
      </div>

      {/* 搜索网站管理 */}
      <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">搜索网站管理</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus size={16} />
            {showAddForm ? '取消添加' : '添加网站'}
          </button>
        </div>

        {/* 添加网站表单 */}
        {showAddForm && (
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  网站名称
                </label>
                <input
                  type="text"
                  placeholder="输入网站名称"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={newSource.name}
                  onChange={(e) => setNewSource({ ...newSource, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  网站URL
                </label>
                <input
                  type="url"
                  placeholder="输入网站URL（如：https://finance.sina.com.cn）"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={newSource.url}
                  onChange={(e) => setNewSource({ ...newSource, url: e.target.value })}
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="enabled"
                  checked={newSource.enabled}
                  onChange={(e) => setNewSource({ ...newSource, enabled: e.target.checked })}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label htmlFor="enabled" className="text-sm font-medium text-gray-700">
                  启用该网站
                </label>
              </div>
              <button
                onClick={handleAddSource}
                className="flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors bg-green-600 hover:bg-green-700 text-white"
              >
                <Save size={16} />
                保存新网站
              </button>
            </div>
          </div>
        )}

        {/* 网站列表 */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  网站名称
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  网站URL
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {searchSources.map((source) => (
                <tr key={source.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingSource?.id === source.id ? (
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={editingSource.name}
                        onChange={(e) => setEditingSource({ ...editingSource, name: e.target.value })}
                      />
                    ) : (
                      <div className="text-sm font-medium text-gray-900">{source.name}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingSource?.id === source.id ? (
                      <input
                        type="url"
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={editingSource.url}
                        onChange={(e) => setEditingSource({ ...editingSource, url: e.target.value })}
                      />
                    ) : (
                      <div className="text-sm text-gray-500">
                        <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                          {source.url}
                        </a>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingSource?.id === source.id ? (
                      <input
                        type="checkbox"
                        checked={editingSource.enabled}
                        onChange={(e) => setEditingSource({ ...editingSource, enabled: e.target.checked })}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    ) : (
                      <div className={`text-sm font-medium ${source.enabled ? 'text-green-600' : 'text-red-600'}`}>
                        {source.enabled ? '启用' : '禁用'}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {editingSource?.id === source.id ? (
                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveEdit}
                          className="text-green-600 hover:text-green-800"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <span className="text-lg">✕</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditSource(source)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteSource(source.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={18} />
                        </button>
                        <button
                          onClick={() => handleToggleSource(source.id)}
                          className={`p-1 rounded ${source.enabled ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}
                        >
                          {source.enabled ? '禁用' : '启用'}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {searchSources.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            暂无搜索网站，点击"添加网站"开始添加
          </div>
        )}
      </div>

      {/* 来源权重配置（预留） */}
      <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">来源权重配置（开发中）</h2>
        <p className="text-gray-500">该功能正在开发中，敬请期待...</p>
      </div>
    </div>
  );
};

export default SettingsPage;
