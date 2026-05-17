import React, { forwardRef } from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const CodeEditor = forwardRef<HTMLTextAreaElement, CodeEditorProps>(
  ({ value, onChange, placeholder }, ref) => {
    return (
      <div className="bg-code rounded-xl overflow-hidden shadow-xl">
        <div className="bg-editor px-4 py-2 flex items-center justify-between">
          <span className="text-slate-400 text-sm font-mono flex items-center gap-2">
            <span>📝</span> 编辑器 · 可修改代码
          </span>
          <span className="text-xs text-slate-500">pandas / numpy / matplotlib 已预置</span>
        </div>
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
          className="w-full h-[380px] bg-code text-slate-200 p-4 font-mono text-sm leading-relaxed resize-y outline-none"
          style={{ tabSize: 4 }}
        />
      </div>
    );
  }
);

CodeEditor.displayName = 'CodeEditor';
