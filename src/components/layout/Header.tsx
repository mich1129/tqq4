import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">📊</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Pandas 实战训练营</h1>
              <p className="text-xs text-slate-500">浏览器内运行 Python 代码</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">课程介绍</a>
            <a href="#" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">项目列表</a>
            <a href="#" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">帮助文档</a>
          </nav>
        </div>
      </div>
    </header>
  );
};
