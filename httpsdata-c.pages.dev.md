# 数据分析学习网站 - 完整代码整理

## 📁 项目结构

```
data-analysis-learning/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # 导航栏组件
│   │   └── ProjectCard.tsx      # 项目卡片组件
│   ├── data/
│   │   └── projects.ts          # 10个项目数据 + 考试模块数据
│   ├── hooks/
│   │   └── usePyodide.ts       # Pyodide Python环境管理
│   ├── pages/
│   │   ├── HomePage.tsx        # 首页
│   │   ├── ProjectDetailPage.tsx # 项目详情页
│   │   ├── ExamPage.tsx        # 考试中心页
│   │   └── ExamDetailPage.tsx   # 考试详情页
│   ├── types/
│   │   └── index.ts            # TypeScript类型定义
│   ├── App.tsx                 # 应用入口/路由配置
│   ├── main.tsx                # React渲染入口
│   └── index.css               # 全局样式
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

---

## 📄 入口文件

### `/workspace/data-analysis-learning/src/main.tsx`

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `/workspace/data-analysis-learning/index.html`

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pandas 数据分析学习平台</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## 📄 类型定义

### `/workspace/data-analysis-learning/src/types/index.ts`

```typescript
export interface Project {
  id: number;
  name: string;
  level: '入门' | '进阶' | '高级';
  levelType: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  desc: string;
  dataset: string;
  code: string;
  sampleData: string;
  knowledge?: string;
}
```

---

## 📄 路由配置

### `/workspace/data-analysis-learning/src/App.tsx`

```tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ExamPage from './pages/ExamPage';
import ExamDetailPage from './pages/ExamDetailPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/exam/:id" element={<ExamDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
```

---

## 📄 导航栏组件

### `/workspace/data-analysis-learning/src/components/Navbar.tsx`

```tsx
import { Link, useLocation } from 'react-router-dom';
import { Database, GraduationCap } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl">
              <Database className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-800">
              Pandas 数据分析学习平台
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Database className="w-4 h-4" />
              实战项目
            </Link>
            <Link
              to="/exam"
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive('/exam') || location.pathname.startsWith('/exam/')
                  ? 'bg-indigo-100 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              考试中心
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
```

---

## 📄 首页

### `/workspace/data-analysis-learning/src/pages/HomePage.tsx`

```tsx
import { motion } from 'framer-motion';
import { Database, Zap, TrendingUp, Award, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projects';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-purple-700 bg-clip-text text-transparent mb-4">
            从零开始掌握数据分析核心技能
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            10个精选实战项目 · 完全在浏览器中体验代码逻辑 · 真实数据集示例
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <Database className="w-4 h-4 text-blue-600" />
              真实数据集
            </span>
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <Zap className="w-4 h-4 text-amber-500" />
              实时运行逻辑
            </span>
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              循序渐进
            </span>
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <Award className="w-4 h-4 text-purple-500" />
              技能认证模拟
            </span>
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-2xl font-bold text-slate-800 mb-6 flex items-center justify-between"
        >
          <span>📚 精选项目 — 共10个项目</span>
          <Link
            to="/exam"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
            前往考试中心
          </Link>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white/50 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
          <p className="mb-2">
            💡 提示：点击「开始学习」将跳转到项目详情页面，包含示例数据集和可运行的 Pandas 代码片段。
          </p>
          <p>
            你可以在本地 Jupyter / Python 环境或在线平台（如 Deepnote, Google Colab）中运行这些代码。
          </p>
        </div>
      </footer>
    </div>
  );
}
```

---

## 📄 项目卡片组件

### `/workspace/data-analysis-learning/src/components/ProjectCard.tsx`

```tsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, FileCode } from 'lucide-react';
import type { Project } from '../types';
import { projectIcons } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const levelColors = {
    beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    intermediate: 'bg-amber-50 text-amber-700 border-amber-200',
    advanced: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/project/${project.id}`}>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col group">
          <div className="flex items-start justify-between mb-4">
            <span className="text-4xl">{projectIcons[index]}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${levelColors[project.levelType]}`}>
              {project.level}
            </span>
          </div>
          
          <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
            {project.name}
          </h3>
          
          <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
            {project.desc}
          </p>
          
          <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
            <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full">
              <Clock className="w-3 h-3" />
              {project.duration}
            </span>
            <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full">
              <FileCode className="w-3 h-3" />
              {project.dataset}
            </span>
          </div>
          
          <button className="w-full bg-slate-800 hover:bg-blue-600 text-white font-medium py-2.5 px-4 rounded-xl transition-colors duration-200">
            开始学习
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
```

---

## 📄 项目详情页

### `/workspace/data-analysis-learning/src/pages/ProjectDetailPage.tsx`

```tsx
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, FileCode, Copy, CheckCircle, Lightbulb, BookOpen, Play, Loader, Edit3, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { getProjectById, projectIcons } from '../data/projects';
import { usePyodide, runPythonCode } from '../hooks/usePyodide';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  
  const { pyodide, ready, loading, progress } = usePyodide();
  const project = getProjectById(Number(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-4">项目未找到</h1>
          <Link to="/" className="text-blue-600 hover:underline">返回首页</Link>
        </div>
      </div>
    );
  }

  const [editedCode, setEditedCode] = useState(project.code);

  const handleCopy = () => {
    navigator.clipboard.writeText(isEditing ? editedCode : project.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setEditedCode(project.code);
    setIsEditing(false);
  };

  const runCode = async () => {
    if (!ready || !pyodide || isRunning) return;
    setIsRunning(true);
    setOutput('');
    setError('');
    const result = await runPythonCode(pyodide, isEditing ? editedCode : project.code);
    if (result.error) {
      setError(result.error);
    } else {
      setOutput(result.output);
    }
    setIsRunning(false);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedCode(e.target.value);
    setIsEditing(true);
  };

  const levelBgColors = {
    beginner: 'from-emerald-500 to-teal-500',
    intermediate: 'from-amber-500 to-orange-500',
    advanced: 'from-rose-500 to-pink-500',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            返回项目列表
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden mb-8">
          <div className={`bg-gradient-to-r ${levelBgColors[project.levelType]} p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">{projectIcons[project.id - 1]}</span>
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white/20 mb-2">{project.level}</span>
                <h1 className="text-3xl font-bold">{project.name}</h1>
              </div>
            </div>
            <p className="text-white/90 text-lg">{project.desc}</p>
          </div>

          <div className="p-8">
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-sm text-slate-700">
                <Clock className="w-4 h-4 text-blue-600" />{project.duration}
              </span>
              <span className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-sm text-slate-700">
                <FileCode className="w-4 h-4 text-purple-600" />{project.dataset}
              </span>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8">
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">项目介绍</h3>
                  <ul className="mt-3 space-y-2">
                    <li className="flex items-center gap-2 text-sm text-blue-800">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>理解数据分析的基本流程和方法
                    </li>
                    <li className="flex items-center gap-2 text-sm text-blue-800">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>掌握 Pandas 数据处理的核心函数
                    </li>
                    <li className="flex items-center gap-2 text-sm text-blue-800">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>能够独立完成类似的数据分析任务
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-8">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-emerald-900 mb-2">数据集说明</h3>
                  <p className="text-emerald-800 text-sm">{project.sampleData}</p>
                </div>
              </div>
            </div>

            {project.knowledge && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 knowledge-content"
                dangerouslySetInnerHTML={{ __html: project.knowledge }} />
            )}

            <div className="bg-slate-800 rounded-2xl overflow-hidden mb-6">
              <div className="flex items-center justify-between px-5 py-3 bg-slate-950">
                <div className="flex items-center gap-3">
                  <span className="text-slate-400 text-sm font-medium">Python 代码示例</span>
                  {isEditing && (
                    <span className="text-xs text-amber-400 flex items-center gap-1">
                      <Edit3 className="w-3 h-3" />已编辑
                    </span>
                  )}
                  {loading && <span className="text-xs text-amber-400 animate-pulse">{progress}</span>}
                </div>
                <div className="flex items-center gap-2">
                  {isEditing && (
                    <button onClick={handleReset} className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded-lg text-sm transition-colors">
                      <RotateCcw className="w-4 h-4" />恢复
                    </button>
                  )}
                  <button onClick={runCode} disabled={!ready || isRunning}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-3 py-1.5 rounded-lg text-sm transition-colors">
                    {isRunning ? (<><Loader className="w-4 h-4 animate-spin" />运行中...</>) : (<><Play className="w-4 h-4" />运行代码</>)}
                  </button>
                  <button onClick={handleCopy} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded-lg text-sm transition-colors">
                    {copied ? (<><CheckCircle className="w-4 h-4 text-emerald-400" />已复制</>) : (<><Copy className="w-4 h-4" />复制</>)}
                  </button>
                </div>
              </div>
              <div className="relative">
                <textarea value={editedCode} onChange={handleCodeChange}
                  className="w-full min-h-[400px] p-5 code-editor text-sm font-mono resize-y focus:outline-none"
                  spellCheck={false} placeholder="在此编辑代码..."
                  style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace", tabSize: 2, lineHeight: 1.6 }} />
                <div className="absolute top-2 right-2 text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                  点击代码区域即可编辑
                </div>
              </div>
            </div>

            {(output || error) && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className={`rounded-2xl overflow-hidden mb-6 ${error ? 'bg-rose-900' : 'bg-slate-900'}`}>
                <div className="px-5 py-3 bg-slate-950 border-b border-slate-800">
                  <span className="text-slate-400 text-sm font-medium">{error ? '❌ 执行错误' : '📤 运行结果'}</span>
                </div>
                <pre className={`p-5 text-sm font-mono overflow-x-auto max-h-96 ${error ? 'text-rose-300' : 'text-emerald-400'}`}>
                  <code>{error || output}</code>
                </pre>
              </motion.div>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-2">运行说明</h3>
                  <p className="text-amber-800 text-sm leading-relaxed">
                    💡 现在可以自由编辑代码了！修改代码后点击「运行代码」执行修改后的版本。<br />
                    🚀 点击「恢复」按钮可还原到原始代码。<br />
                    💻 也可以复制代码到本地 Jupyter / Python 环境中运行。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }} className="flex justify-center">
          <Link to="/" className="inline-flex items-center gap-2 bg-slate-800 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-xl transition-colors">
            返回项目列表
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
```

---

## 📄 考试中心页

### `/workspace/data-analysis-learning/src/pages/ExamPage.tsx`

```tsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, CheckCircle, Clock, Award } from 'lucide-react';
import { examModules, projectsData } from '../data/projects';

export default function ExamPage() {
  const completedProjects = [1, 2, 3, 4, 5];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full mb-6">
            <GraduationCap className="w-6 h-6" />
            <span className="text-lg font-bold">考试中心</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-800 via-indigo-700 to-purple-700 bg-clip-text text-transparent mb-4">
            数据分析项目考试
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            完成10个项目学习后，参加考试检验掌握程度 · 每套3道题混合题型
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <CheckCircle className="w-4 h-4 text-emerald-500" />10套考试
            </span>
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <Award className="w-4 h-4 text-amber-500" />选择+填空题
            </span>
            <span className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-200">
              <Clock className="w-4 h-4 text-blue-500" />随时作答
            </span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-8">
          <p className="text-amber-800 text-sm text-center">
            💡 建议先完成对应项目的学习，再进入考试。考试题目涵盖该项目的核心知识点和代码实现。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {examModules.map((exam, index) => {
            const project = projectsData.find(p => p.id === exam.projectId);
            const isCompleted = completedProjects.includes(exam.projectId);
            
            return (
              <motion.div key={exam.projectId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}>
                <Link to={`/exam/${exam.projectId}`}>
                  <div className={`bg-white rounded-2xl border p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full ${
                    isCompleted ? 'border-emerald-200' : 'border-slate-200'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold ${
                          isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'
                        }`}>{exam.projectId}</span>
                        <div>
                          <h3 className="font-bold text-lg text-slate-800">{exam.title}</h3>
                          <p className="text-xs text-slate-500">{project?.duration}</p>
                        </div>
                      </div>
                      {isCompleted && (
                        <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                          <CheckCircle className="w-3 h-3" />已完成
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs">{exam.questions.length}道题</span>
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs">{exam.questions.filter(q => q.type === 'choice').length}选择题</span>
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs">{exam.questions.filter(q => q.type === 'fill').length}填空题</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${
                        project?.levelType === 'beginner' ? 'text-emerald-600' :
                        project?.levelType === 'intermediate' ? 'text-amber-600' : 'text-rose-600'
                      }`}>{project?.level}</span>
                      <span className="text-sm text-indigo-600 font-medium">开始考试 →</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors">
            ← 返回项目列表
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
```

---

## 📄 考试详情页

### `/workspace/data-analysis-learning/src/pages/ExamDetailPage.tsx`

```tsx
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Award, Send, RotateCcw } from 'lucide-react';
import { getExamByProjectId, getProjectById } from '../data/projects';

export default function ExamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const exam = getExamByProjectId(Number(id));
  const project = getProjectById(Number(id));

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<Record<number, boolean>>({});

  if (!exam || !project) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-4">考试未找到</h1>
          <Link to="/exam" className="text-indigo-600 hover:underline">返回考试中心</Link>
        </div>
      </div>
    );
  }

  const handleAnswerChange = (qIndex: number, value: string) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIndex]: value }));
  };

  const handleSubmit = () => {
    const newResults: Record<number, boolean> = {};
    exam.questions.forEach((q, i) => {
      const userAnswer = answers[i]?.trim().toLowerCase();
      const correctAnswer = q.answer.toLowerCase();
      if (q.type === 'choice') {
        newResults[i] = userAnswer === correctAnswer;
      } else {
        newResults[i] = userAnswer === correctAnswer || userAnswer === correctAnswer.replace(/['"]/g, '');
      }
    });
    setResults(newResults);
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setResults({});
  };

  const correctCount = Object.values(results).filter(Boolean).length;
  const totalQuestions = exam.questions.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const passed = score >= 60;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/exam" className="inline-flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />返回考试中心
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 rounded-xl p-3"><Award className="w-8 h-8" /></div>
              <div>
                <span className="text-sm opacity-80">{project.name} 考试</span>
                <h1 className="text-2xl font-bold">{exam.title}</h1>
              </div>
            </div>
          </div>

          <div className="p-8">
            {submitted && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className={`rounded-2xl p-6 mb-8 text-center ${passed ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}`}>
                <div className={`text-5xl font-bold mb-2 ${passed ? 'text-emerald-600' : 'text-rose-600'}`}>{score}分</div>
                <p className={`text-lg ${passed ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {passed ? '🎉 恭喜通过考试！' : '继续加油，下次一定能通过！'}
                </p>
                <p className="text-sm text-slate-600 mt-2">正确 {correctCount}/{totalQuestions} 题</p>
              </motion.div>
            )}

            <div className="space-y-6">
              {exam.questions.map((question, qIndex) => {
                const isCorrect = results[qIndex];
                
                return (
                  <motion.div key={qIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: qIndex * 0.1 }}
                    className={`rounded-2xl p-5 border ${
                      submitted ? (isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200') : 'bg-slate-50 border-slate-200'
                    }`}>
                    <div className="flex items-start gap-3 mb-4">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                        submitted ? (isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') : 'bg-indigo-500 text-white'
                      }`}>{qIndex + 1}</span>
                      <p className="text-slate-800 font-medium flex-1">{question.text}</p>
                      {submitted && (isCorrect ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-rose-500" />)}
                    </div>

                    {question.type === 'choice' && question.options && (
                      <div className="space-y-2 ml-10">
                        {question.options.map((option) => {
                          const isSelected = answers[qIndex] === option;
                          const isCorrectOption = option === question.answer;
                          
                          return (
                            <label key={option}
                              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                                submitted ? (isCorrectOption ? 'bg-emerald-100 border border-emerald-300 text-emerald-800' :
                                  (isSelected ? 'bg-rose-100 border border-rose-300 text-rose-800' : 'bg-white border border-slate-200 text-slate-600')) :
                                  (isSelected ? 'bg-indigo-100 border border-indigo-300 text-indigo-800' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50')
                              }`}>
                              <input type="radio" name={`q-${qIndex}`} value={option} checked={isSelected}
                                onChange={() => handleAnswerChange(qIndex, option)} disabled={submitted} className="w-4 h-4 text-indigo-600" />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {question.type === 'fill' && (
                      <div className="ml-10">
                        <input type="text" value={answers[qIndex] || ''}
                          onChange={(e) => handleAnswerChange(qIndex, e.target.value)} disabled={submitted}
                          placeholder="请输入答案..."
                          className={`w-full px-4 py-3 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                            submitted ? (isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-rose-50 border-rose-300 text-rose-800') : 'bg-white border-slate-300 text-slate-800'
                          }`} />
                        {submitted && !isCorrect && (
                          <p className="mt-2 text-sm text-slate-600">正确答案: <span className="font-medium text-emerald-600">{question.answer}</span></p>
                        )}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
              {submitted ? (
                <button onClick={handleReset} className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-2.5 rounded-xl transition-colors">
                  <RotateCcw className="w-4 h-4" />重新答题
                </button>
              ) : (
                <div className="text-sm text-slate-500">已答题: {Object.keys(answers).length}/{totalQuestions}</div>
              )}
              
              {!submitted ? (
                <button onClick={handleSubmit} disabled={Object.keys(answers).length < totalQuestions}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl transition-colors">
                  <Send className="w-4 h-4" />提交答案
                </button>
              ) : (
                <Link to={`/project/${id}`} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl transition-colors">
                  查看项目详情
                </Link>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }} className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors">← 返回项目列表</Link>
        </motion.div>
      </div>
    </div>
  );
}
```

---

## 📄 Pyodide Hook

### `/workspace/data-analysis-learning/src/hooks/usePyodide.ts`

```typescript
import { useState, useEffect } from 'react';

declare global {
  interface Window {
    loadPyodide: any;
    pyodideInstance: any;
    pyodideReady: boolean;
  }
}

export interface PyodideState {
  pyodide: any;
  ready: boolean;
  loading: boolean;
  progress: string;
  error: string;
}

export function usePyodide() {
  const [state, setState] = useState<PyodideState>({
    pyodide: null,
    ready: false,
    loading: true,
    progress: '正在连接Python环境...',
    error: ''
  });

  useEffect(() => {
    const initPyodide = async () => {
      if (window.pyodideReady && window.pyodideInstance) {
        setState({
          pyodide: window.pyodideInstance,
          ready: true,
          loading: false,
          progress: '已就绪',
          error: ''
        });
        return;
      }

      try {
        setState(prev => ({ ...prev, progress: '正在加载Python核心...' }));

        if (!window.loadPyodide) {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js';
          script.async = true;
          document.head.appendChild(script);

          await new Promise<void>((resolve, reject) => {
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load Pyodide script'));
          });
        }

        setState(prev => ({ ...prev, progress: '正在初始化Python运行时...' }));
        const pyodide = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'
        });

        setState(prev => ({ ...prev, progress: '正在安装核心库 (pandas, numpy)...' }));
        await pyodide.loadPackage(['pandas', 'numpy']);

        setState(prev => ({ ...prev, progress: '正在安装扩展库 (scipy, statsmodels)...' }));
        await pyodide.loadPackage(['scipy', 'statsmodels']);

        window.pyodideInstance = pyodide;
        window.pyodideReady = true;

        setState({
          pyodide,
          ready: true,
          loading: false,
          progress: '已就绪',
          error: ''
        });

      } catch (err: any) {
        console.error('Pyodide initialization failed:', err);
        setState({
          pyodide: null,
          ready: false,
          loading: false,
          progress: '',
          error: 'Python环境加载失败，请刷新页面重试'
        });
      }
    };

    initPyodide();
  }, []);

  return state;
}

export async function runPythonCode(pyodide: any, code: string): Promise<{ output: string; error: string }> {
  try {
    pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
    `);

    const modifiedCode = code.replace(/plt\.(show|savefig)/g, '# plt.show() 已禁用');
    await pyodide.runPythonAsync(modifiedCode);

    const stdout = pyodide.runPython('sys.stdout.getvalue()');
    const stderr = pyodide.runPython('sys.stderr.getvalue()');

    let result = '';
    if (stdout) result += stdout;
    if (stderr && stderr.trim()) {
      result += '\n[错误]\n' + stderr;
    }

    if (!result.trim()) {
      result = '[代码执行完成，无输出]';
    }

    return { output: result, error: '' };
  } catch (err: any) {
    return { output: '', error: err.message || '代码执行出错' };
  }
}
```

---

## 📄 项目数据 (部分代码)

### `/workspace/data-analysis-learning/src/data/projects.ts`

包含10个实战项目和10套考试题目，完整内容较长，主要结构如下：

```typescript
import type { Project } from '../types';
export { type Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 1,
    name: '数据清洗实战',
    level: '入门',
    levelType: 'beginner',
    duration: '30分钟',
    desc: '缺失值、重复值、异常值处理，奠定数据质量基石。',
    dataset: 'retail_orders.csv',
    sampleData: '零售订单含缺失销售额，空数量、重复订单。',
    knowledge: `<div class="space-y-4">...详细知识点HTML...</div>`,
    code: `import pandas as pd\nimport numpy as np\n...Python代码...`
  },
  // ... 其他9个项目
];

export const projectIcons = ['🧹', '📊', '🛒', '👥', '📈', '🔬', '⏰', '🔧', '🎯', '🔗'];

export interface ExamQuestion {
  text: string;
  type: 'choice' | 'fill';
  options?: string[];
  answer: string;
}

export interface ExamModule {
  projectId: number;
  title: string;
  questions: ExamQuestion[];
}

export const examModules: ExamModule[] = [
  {
    projectId: 1,
    title: '数据清洗实战考试',
    questions: [
      { text: '...', type: 'choice', options: ['...', '...'], answer: '...' },
      { text: '...', type: 'fill', answer: '...' }
    ]
  },
  // ... 其他9套考试
];

export const getProjectById = (id: number): Project | undefined => { ... };
export const getExamByProjectId = (projectId: number): ExamModule | undefined => { ... };
```

---

## 📄 全局样式

### `/workspace/data-analysis-learning/src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.code-editor {
  background-color: #1e1e1e;
  color: #d4d4d4;
  font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
}

.code-editor::selection {
  background-color: #264f78;
}

.knowledge-content h4 {
  @apply font-bold mb-2;
}

.knowledge-content p {
  @apply text-sm text-slate-600;
}

.knowledge-content code {
  @apply bg-slate-100 px-1 rounded text-xs font-mono;
}
```

---

## 📄 配置文件

### `/workspace/data-analysis-learning/package.json`

```json
{
  "name": "data-analysis-learning",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^12.38.0",
    "lucide-react": "^1.14.0",
    "react": "^19.2.6",
    "react-dom": "^19.2.6",
    "react-router-dom": "^7.14.2"
  },
  "devDependencies": {
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "autoprefixer": "^10.5.0",
    "postcss": "^8.5.12",
    "tailwindcss": "^3.4.19",
    "typescript": "~6.0.2",
    "vite": "^8.0.11"
  }
}
```
