
import React, { useState, useCallback } from 'react';
import { 
  Sparkles, 
  ArrowRight,
  Link as LinkIcon
} from 'lucide-react';
import { DEFAULT_PREFIX } from './constants';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [inputUrl, setInputUrl] = useState('');
  const [aiTip, setAiTip] = useState<string>('输入网址开始转换');
  const [isLoading, setIsLoading] = useState(false);

  const transformUrl = (url: string) => {
    let cleanUrl = url.trim();
    if (!cleanUrl) return '';
    return `${DEFAULT_PREFIX}${cleanUrl}`;
  };

  const handleTransform = useCallback(async () => {
    if (!inputUrl.trim()) return;

    const transformed = transformUrl(inputUrl);
    
    // AI Analysis for a better user experience
    setIsLoading(true);
    const tip = await geminiService.getLinkTip(inputUrl);
    setAiTip(tip);
    setIsLoading(false);

    // Open link in new tab
    window.open(transformed, '_blank');
  }, [inputUrl]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-24">
      {/* Header */}
      <header className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-3 mb-6 bg-blue-600/20 rounded-2xl border border-blue-500/30">
          <LinkIcon className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
          VIP电影解析
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          输入原始 URL，我们将自动为您添加解析前缀。专业、高效、智能。
        </p>
      </header>

      {/* Main Input Section */}
      <main className="space-y-8">
        <div className="glass p-8 rounded-3xl shadow-2xl">
          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                placeholder="请输入网址 (例如: example.com/video/123)"
                className="w-full bg-slate-900/50 border border-slate-700/50 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 rounded-2xl py-4 px-6 text-lg outline-none transition-all duration-200 pr-32"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTransform()}
              />
              <button
                onClick={handleTransform}
                disabled={!inputUrl}
                className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-6 rounded-xl font-semibold flex items-center gap-2 transition-all active:scale-95"
              >
                跳转 <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* AI Insight Box */}
            <div className={`flex items-start gap-3 p-4 rounded-2xl transition-all ${isLoading ? 'bg-blue-900/10 animate-pulse' : 'bg-blue-900/20'}`}>
              <Sparkles className={`w-5 h-5 mt-0.5 text-blue-400 ${isLoading ? 'animate-spin' : ''}`} />
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">
                  AI 智能解析
                </span>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {isLoading ? '正在分析链接内容...' : aiTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} VIP 电影解析 Pro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
