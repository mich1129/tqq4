# Pandas 数据分析实战训练营 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        A[React 18 应用]
        B[React Router 路由]
        C[状态管理 Context]
    end
    
    subgraph UI层
        D[Tailwind CSS]
        E[Font Awesome Icons]
        F[自定义组件库]
    end
    
    subgraph 核心功能层
        G[Pyodide Python执行引擎]
        H[代码编辑器组件]
        I[输出渲染组件]
    end
    
    subgraph 数据层
        J[Mock JSON 项目数据]
        K[LocalStorage 持久化]
    end
    
    A --> B
    A --> C
    C --> G
    C --> H
    C --> I
    G --> J
    H --> J
    I --> K
```

## 2. 技术栈说明

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **路由管理**：React Router DOM v6
- **图标库**：Font Awesome 6
- **动画库**：Framer Motion
- **数据管理**：React Context + useReducer
- **持久化**：LocalStorage
- **Python执行**：Pyodide WebAssembly
- **支持的Python库**：pandas, numpy, matplotlib, scipy, sklearn

## 3. 路由定义

| 路由路径 | 页面名称 | 功能描述 |
|---------|---------|---------|
| `/` | 首页 | Hero展示、项目列表、特色介绍、工作区 |

## 4. 数据模型

### 4.1 项目数据

```typescript
interface Project {
  id: number;
  name: string;
  level: '入门30分钟' | '进阶45分钟' | '高级60分钟';
  emoji: string;
  desc: string;
  dataset: string;
  sampleCode: string;
}
```

### 4.2 用户学习数据

```typescript
interface UserProgress {
  projectId: number;
  lastCode: string;
  completedAt: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  favorites: number[];
  progress: UserProgress[];
}
```

## 5. 组件架构

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── Card.tsx
│   ├── project/
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectGrid.tsx
│   │   └── FeatureItem.tsx
│   └── workspace/
│       ├── CodeEditor.tsx
│       ├── OutputConsole.tsx
│       ├── RunButton.tsx
│       └── ChartRenderer.tsx
├── pages/
│   └── HomePage.tsx
├── context/
│   ├── AuthContext.tsx
│   └── ProjectContext.tsx
├── hooks/
│   ├── usePyodide.ts
│   ├── useProjects.ts
│   └── useLocalStorage.ts
├── data/
│   └── projectsData.ts
├── utils/
│   └── helpers.ts
└── App.tsx
```

## 6. 页面详细设计

### 6.1 首页布局

```
┌────────────────────────────────────────────────────────────┐
│  Header (简洁导航)                                           │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Hero Section                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              📊 Pandas 数据分析实战训练营              │  │
│  │                                                        │  │
│  │    10个精选实战项目，从入门到进阶                      │  │
│  │    完全在浏览器中运行代码                              │  │
│  │                                                        │  │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐      │  │
│  │  │真实数据集│ │实时运行代码│ │循序渐进  │ │徽章认证│      │  │
│  │  └────────┘ └────────┘ └────────┘ └────────┘      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  精选项目                                                   │
│  ┌──────────────────────────────────────────────┐         │
│  │  🧹 数据清洗实战                              │         │
│  │      掌握Pandas数据清洗的核心技能...          │         │
│  │      retail_orders.csv    [开始学习]         │         │
│  └──────────────────────────────────────────────┘         │
│                                                             │
│  (更多项目卡片网格)                                          │
│                                                             │
├────────────────────────────────────────────────────────────┤
│  Python 交互实验室                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  🐍 Python 交互实验室        [运行代码 Ctrl+Enter]    │  │
│  │  ┌────────────────────┐ ┌────────────────────┐      │  │
│  │  │ # 代码编辑器       │ │ # 控制台输出        │      │  │
│  │  │ import pandas...   │ │ 原始数据: ...      │      │  │
│  │  │                     │ │ 清洗后数据: ...    │      │  │
│  │  │                     │ │                    │      │  │
│  │  └────────────────────┘ └────────────────────┘      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
├────────────────────────────────────────────────────────────┤
│  Footer                                                     │
└────────────────────────────────────────────────────────────┘
```

## 7. Pyodide 集成设计

### 7.1 初始化流程

1. 应用启动时后台静默加载 Pyodide
2. 预装常用库：pandas, numpy, matplotlib, scipy
3. 设置 matplotlib 为无头后端 (Agg)
4. 重定向 stdout/stderr 用于输出捕获

### 7.2 代码执行流程

```
用户点击运行
    ↓
检查 Pyodide 是否就绪
    ↓ (未就绪时显示加载提示)
执行用户代码
    ↓
捕获 stdout/stderr 输出
    ↓
检查是否有图表生成
    ↓ (有图表时)
    ↓
    将图表转为 Base64
    ↓
显示输出结果和图表
```

### 7.3 错误处理

- 语法错误：红色高亮显示
- 运行时错误：显示错误堆栈
- 超时处理：5秒超时警告

## 8. 性能优化策略

- **懒加载 Pyodide**：用户首次点击项目时才加载
- **预加载优化**：首屏渲染后异步加载 Python 环境
- **组件代码分割**：React.lazy + Suspense
- **CSS优化**：Tailwind purge未使用样式
- **动画优化**：will-change、transform优先

## 9. 无障碍设计

- 所有图片添加alt文本
- 键盘导航支持（Tab, Enter, Escape, Ctrl+Enter）
- ARIA标签规范使用
- 颜色对比度符合WCAG AA标准
- 焦点状态明显可见
