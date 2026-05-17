import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="text-center">
          <p className="text-slate-500 text-sm mb-2">
            ⚡ 无需安装 Python 环境 | 基于 Pyodide (WebAssembly) 真实运行 Pandas
          </p>
          <p className="text-slate-400 text-xs">
            所有数据集均内置模拟 | © 2024 Pandas 数据分析实战训练营
          </p>
        </div>
      </div>
    </footer>
  );
};
