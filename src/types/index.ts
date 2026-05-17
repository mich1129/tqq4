export interface KnowledgePoint {
  title: string;
  content: string;
  code?: string;
}

export interface Practice {
  id: number;
  question: string;
  type: 'single' | 'multiple' | 'code';
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface Exam {
  id: number;
  question: string;
  type: 'single' | 'multiple' | 'code';
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  points: number;
}

export interface Project {
  id: number;
  name: string;
  level: '入门' | '进阶' | '高级';
  levelType: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  emoji: string;
  desc: string;
  dataset: string;
  sampleData: string;
  code: string;
  knowledgePoints: KnowledgePoint[];
  practices: Practice[];
  exam: Exam[];
}

export interface PyodideState {
  isReady: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface ExecutionResult {
  output: string;
  chart: string | null;
  error: string | null;
  isRunning: boolean;
}
