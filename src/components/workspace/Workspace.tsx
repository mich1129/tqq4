import React, { useState, useEffect, useRef } from 'react';
import { CodeEditor } from './CodeEditor';
import { OutputConsole } from './OutputConsole';
import { RunButton } from './RunButton';
import { usePyodideStore } from '../../store/pyodideStore';

interface WorkspaceProps {
  projectName: string;
  projectEmoji: string;
  initialCode: string;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  projectName,
  projectEmoji,
  initialCode,
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [chart, setChart] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const { executeCode, initialize, isReady, isLoading } = usePyodideStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    setCode(initialCode);
    setOutput('');
    setChart(null);
    setError(null);
  }, [initialCode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [code]);

  const handleRun = async () => {
    if (!isReady || isRunning) return;
    
    setIsRunning(true);
    setError(null);
    setOutput('');
    setChart(null);

    const result = await executeCode(code);
    
    setOutput(result.output);
    setChart(result.chart);
    setError(result.error);
    setIsRunning(false);
  };

  return (
    <div className="border-t-2 border-slate-200 pt-8 mt-12">
      <div className="flex items-baseline justify-between mb-6 flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-primary flex items-center gap-3">
          <span>🐍</span> Python 交互实验室
          <span className="text-base font-medium bg-sky-100 text-sky-800 px-3 py-1 rounded-full">
            {projectEmoji} {projectName}
          </span>
        </h2>
        <RunButton onClick={handleRun} isRunning={isRunning} disabled={!isReady} />
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0">
          <CodeEditor
            ref={editorRef}
            value={code}
            onChange={setCode}
          />
        </div>
        <div className="flex-1 min-w-0">
          <OutputConsole
            output={output}
            chart={chart}
            error={error}
            isRunning={isRunning}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};
