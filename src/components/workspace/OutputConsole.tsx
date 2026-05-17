import React from 'react';

interface OutputConsoleProps {
  output: string;
  chart: string | null;
  error: string | null;
  isRunning: boolean;
  isLoading: boolean;
}

export const OutputConsole: React.FC<OutputConsoleProps> = ({
  output,
  chart,
  error,
  isRunning,
  isLoading,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden">
      <div className="bg-slate-100 px-4 py-2 font-semibold text-slate-700 border-b border-slate-200 flex items-center gap-2">
        <span>💻</span> 控制台输出
      </div>
      <div className="flex-1 p-4 overflow-y-auto bg-output font-mono text-sm" style={{ minHeight: '380px', maxHeight: '420px' }}>
        {isLoading && (
          <div className="text-slate-500 flex items-center gap-2">
            <span className="inline-block w-3 h-3 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"></span>
            正在加载 Python 运行环境 (Pyodide)，首次约需10~15秒...
          </div>
        )}
        {isRunning && (
          <div className="text-slate-500 flex items-center gap-2">
            <span className="inline-block w-3 h-3 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"></span>
            正在运行代码...
          </div>
        )}
        {!isLoading && !isRunning && !output && !error && !chart && (
          <div className="text-slate-500">
            ✨ 选择一个项目开始，然后点击运行代码。Pyodide 环境首次加载稍慢，请稍等...
          </div>
        )}
        {error && (
          <div className="bg-errorBg text-error p-3 rounded-lg">
            <div className="font-semibold mb-1 flex items-center gap-2">
              <span>🐛</span> 运行错误
            </div>
            <pre className="whitespace-pre-wrap break-words text-xs">{error}</pre>
          </div>
        )}
        {output && (
          <pre className="whitespace-pre-wrap break-words">{output}</pre>
        )}
        {chart && (
          <div className="mt-4">
            <div className="text-slate-600 mb-2 flex items-center gap-2">
              <span>📊</span> 图表输出
            </div>
            <img 
              src={chart} 
              alt="数据可视化图表" 
              className="max-w-full rounded-lg border border-slate-200" 
            />
          </div>
        )}
      </div>
    </div>
  );
};
