import React from 'react';
import { Project } from '../../types';
import { Card, Badge, Button } from '../ui';

interface ProjectCardProps {
  project: Project;
  onStart: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onStart }) => {
  return (
    <Card hoverable className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{project.emoji}</span>
        <Badge variant="default">{project.level}</Badge>
      </div>
      <h3 className="text-lg font-bold text-primary mb-2">{project.name}</h3>
      <p className="text-slate-600 text-sm mb-4 flex-grow line-clamp-2">{project.desc}</p>
      <div className="mb-4">
        <span className="inline-flex items-center gap-1 text-xs font-mono bg-indigo-50 text-indigo-800 px-2 py-1 rounded">
          <span>📂</span> {project.dataset}
        </span>
      </div>
      <Button 
        onClick={() => onStart(project)}
        className="w-full"
      >
        <span>🚀</span> 开始学习
      </Button>
    </Card>
  );
};
