import React from 'react';

interface RunButtonProps {
  onClick: () => void;
  isRunning: boolean;
  disabled?: boolean;
}

export const RunButton: React.FC<RunButtonProps> = ({ onClick, isRunning, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isRunning}
      className={`
        bg-secondary text-white px-4 py-2 rounded-full font-semibold text-sm
        flex items-center gap-2 transition-all duration-200
        ${disabled || isRunning 
          ? 'opacity-50 cursor-not-allowed' 
          : 'hover:bg-blue-600 active:scale-95'
        }
      `}
    >
      {isRunning ? (
        <>
          <span className="inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          运行中...
        </>
      ) : (
        <>
          <span>▶️</span> 运行代码 (Ctrl+Enter)
        </>
      )}
    </button>
  );
};
