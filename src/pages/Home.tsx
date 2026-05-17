import React, { useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/project/Hero';
import { ProjectCard } from '../components/project/ProjectCard';
import { ProjectDetail } from '../components/project/ProjectDetail';
import { useProjectStore } from '../store/projectStore';
import { usePyodideStore } from '../store/pyodideStore';
import { Project } from '../types';

export const Home: React.FC = () => {
  const { projects, selectedProject, selectProject, clearSelection } = useProjectStore();
  const { initialize } = usePyodideStore();
  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!usePyodideStore.getState().isReady) {
        initialize();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [initialize]);

  const handleStartProject = (project: Project) => {
    selectProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const groupedProjects = {
    beginner: projects.filter(p => p.levelType === 'beginner'),
    intermediate: projects.filter(p => p.levelType === 'intermediate'),
    advanced: projects.filter(p => p.levelType === 'advanced'),
  };

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-slate-50">
        <ProjectDetail 
          project={selectedProject} 
          onBack={clearSelection}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Hero />
        
        {Object.entries(groupedProjects).map(([level, levelProjects]) => (
          <section key={level} className="mb-12">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                {level === 'beginner' && <span className="text-green-500">🌱</span>}
                {level === 'intermediate' && <span className="text-amber-500">🌟</span>}
                {level === 'advanced' && <span className="text-red-500">🔥</span>}
                <span>
                  {level === 'beginner' && '入门课程'}
                  {level === 'intermediate' && '进阶课程'}
                  {level === 'advanced' && '高级课程'}
                </span>
              </h2>
              <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                共 {levelProjects.length} 个项目
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {levelProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onStart={handleStartProject}
                />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">🎯 学习路径</h2>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-green-50 rounded-full">
              <span className="text-2xl">🌱</span>
              <span className="font-medium text-green-700">入门</span>
            </div>
            <div className="w-12 h-0.5 bg-gradient-to-r from-green-400 to-amber-400"></div>
            <div className="flex items-center gap-2 px-6 py-3 bg-amber-50 rounded-full">
              <span className="text-2xl">🌟</span>
              <span className="font-medium text-amber-700">进阶</span>
            </div>
            <div className="w-12 h-0.5 bg-gradient-to-r from-amber-400 to-red-400"></div>
            <div className="flex items-center gap-2 px-6 py-3 bg-red-50 rounded-full">
              <span className="text-2xl">🔥</span>
              <span className="font-medium text-red-700">高级</span>
            </div>
          </div>
          <p className="text-center text-slate-600 mt-6 max-w-2xl mx-auto">
            从数据清洗开始，逐步掌握分组聚合、购物篮分析、客户聚类等核心技能，最终完成高级的数据可视化、A/B测试和特征工程项目。
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};
