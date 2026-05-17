import { create } from 'zustand';
import { PyodideState, ExecutionResult } from '../types';

interface PyodideStore extends PyodideState {
  pyodideInstance: any;
  executeCode: (code: string) => Promise<ExecutionResult>;
  initialize: () => Promise<void>;
}

export const usePyodideStore = create<PyodideStore>((set, get) => ({
  isReady: false,
  isLoading: false,
  error: null,
  pyodideInstance: null,

  initialize: async () => {
    if (get().isReady || get().isLoading) return;
    
    set({ isLoading: true, error: null });
    
    try {
      const pyodideScript = document.createElement('script');
      pyodideScript.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js';
      document.head.appendChild(pyodideScript);
      
      await new Promise<void>((resolve, reject) => {
        pyodideScript.onload = () => resolve();
        pyodideScript.onerror = () => reject(new Error('Failed to load Pyodide'));
      });

      const pyodide = await (window as any).loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/',
      });

      await pyodide.loadPackage(['pandas', 'numpy', 'matplotlib', 'scipy', 'scikit-learn']);

      await pyodide.runPythonAsync(`
        import matplotlib
        matplotlib.use('Agg')
        import matplotlib.pyplot as plt
        import pandas as pd
        import numpy as np
        import sys
        from io import StringIO
      `);

      set({ isReady: true, isLoading: false, pyodideInstance: pyodide });
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.message || 'Failed to initialize Python environment',
        isReady: false 
      });
    }
  },

  executeCode: async (code: string) => {
    const { pyodideInstance, isReady } = get();
    
    if (!isReady || !pyodideInstance) {
      return {
        output: '',
        chart: null,
        error: 'Python environment is not ready',
        isRunning: false
      };
    }

    try {
      await pyodideInstance.runPythonAsync(`
import sys
from io import StringIO
output_capture = StringIO()
sys.stdout = output_capture
sys.stderr = output_capture
      `);

      await pyodideInstance.runPythonAsync(code);
      
      const captured = await pyodideInstance.runPythonAsync(`output_capture.getvalue()`);
      let output = captured || '';
      
      let chart: string | null = null;
      try {
        const imgSrc = await pyodideInstance.runPythonAsync(`
import matplotlib.pyplot as plt
import io
import base64
figs = [plt.figure(n) for n in plt.get_fignums()]
if figs:
    buf = io.BytesIO()
    figs[-1].savefig(buf, format='png', bbox_inches='tight')
    buf.seek(0)
    img_b64 = base64.b64encode(buf.read()).decode()
    plt.close('all')
    img_b64
else:
    ''
        `);
        
        if (imgSrc && imgSrc.length > 0 && imgSrc !== "''") {
          chart = `data:image/png;base64,${imgSrc}`;
        }
      } catch {
        // No chart to capture
      }

      await pyodideInstance.runPythonAsync(`sys.stdout = sys.__stdout__; sys.stderr = sys.__stderr__`);

      return {
        output,
        chart,
        error: null,
        isRunning: false
      };
    } catch (error: any) {
      try {
        await pyodideInstance.runPythonAsync(`sys.stdout = sys.__stdout__; sys.stderr = sys.__stderr__`);
      } catch {
        // Ignore cleanup errors
      }
      
      return {
        output: '',
        chart: null,
        error: error.message || 'Code execution failed',
        isRunning: false
      };
    }
  },
}));
