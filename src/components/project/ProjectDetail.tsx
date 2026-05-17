import React, { useState } from 'react';
import { Project } from '../../data/projectsData';
import { Workspace } from '../workspace/Workspace';
import { KnowledgePoints } from '../knowledge/KnowledgePoints';
import { PracticeModule } from '../practice/PracticeModule';
import { ExamModule } from '../exam/ExamModule';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

type TabType = 'code' | 'knowledge' | 'practice' | 'exam';

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('code');
  const [practiceCompleted, setPracticeCompleted] = useState(false);
  const [practiceScore, setPracticeScore] = useState({ score: 0, total: 0 });

  const tabs = [
    { id: 'code' as TabType, label: '💻 代码实验', icon: '💻' },
    { id: 'knowledge' as TabType, label: '📚 知识点', icon: '📚' },
    { id: 'practice' as TabType, label: '✏️ 练习题', icon: '✏️' },
    { id: 'exam' as TabType, label: '📋 章节测验', icon: '📋' },
  ];

  const handlePracticeComplete = (score: number, total: number) => {
    setPracticeScore({ score, total });
    setPracticeCompleted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
          >
            ← 返回项目列表
          </button>
          <div className="flex items-start gap-4">
            <span className="text-5xl">{project.emoji}</span>
            <div>
              <h1 className="text-2xl font-bold mb-2">{project.name}</h1>
              <p className="text-white/80 mb-3">{project.desc}</p>
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  project.levelType === 'beginner' ? 'bg-green-500' :
                  project.levelType === 'intermediate' ? 'bg-amber-500' : 'bg-red-500'
                }`}>
                  {project.level}
                </span>
                <span className="px-3 py-1 rounded-full text-sm bg-white/20">
                  ⏱️ {project.duration}
                </span>
                <span className="px-3 py-1 rounded-full text-sm bg-white/20">
                  📂 {project.dataset}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-0 px-6 py-4 font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="animate-fadeIn">
          {activeTab === 'code' && (
            <Workspace
              projectName={project.name}
              projectEmoji={project.emoji}
              initialCode={project.code}
            />
          )}

          {activeTab === 'knowledge' && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-6">📚 {project.name} - 核心知识点</h2>
              <KnowledgePoints points={project.knowledgePoints} />
            </div>
          )}

          {activeTab === 'practice' && (
            <div>
              {practiceCompleted ? (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">🎉</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">练习完成！</h3>
                    <p className="text-slate-600">
                      你答对了 {practiceScore.score} / {practiceScore.total} 题
                    </p>
                    <button
                      onClick={() => setPracticeCompleted(false)}
                      className="mt-6 px-6 py-2 rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors"
                    >
                      重新练习
                    </button>
                  </div>
                </div>
              ) : (
                <PracticeModule 
                  practices={project.practices} 
                  onComplete={handlePracticeComplete}
                />
              )}
            </div>
          )}

          {activeTab === 'exam' && (
            <ExamModule examQuestions={project.exam} />
          )}
        </div>
      </div>
    </div>
  );
};
