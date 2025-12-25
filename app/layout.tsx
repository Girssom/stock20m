import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";

// 使用Noto Sans SC字体，更好地支持中文
const notoSansSC = Noto_Sans_SC({
  subsets: ["latin", "chinese-simplified"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A股舆情风控控制台",
  description: "实时监控A股市场舆情风险，提供智能化风险评分和预警",
  keywords: "A股, 舆情, 风控, 风险控制, 股票, 市场监控",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSansSC.className} antialiased bg-gray-50`}>
        {/* 全局导航栏 */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">AlphaSentinel</h1>
                <span className="ml-2 text-sm text-gray-500">A股舆情风控系统</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="/"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-900 bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  仪表盘
                </a>
                <a
                  href="/settings"
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  配置
                </a>
              </div>
            </div>
          </div>
        </nav>
        
        {/* 页面内容 */}
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
