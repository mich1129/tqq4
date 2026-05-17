import { create } from 'zustand';
import { Project } from '../types';
import { projectsData } from '../data/projectsData';

interface ProjectStore {
  projects: Project[];
  selectedProject: Project | null;
  selectProject: (project: Project) => void;
  clearSelection: () => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: projectsData,
  selectedProject: null,
  
  selectProject: (project: Project) => {
    set({ selectedProject: project });
  },
  
  clearSelection: () => {
    set({ selectedProject: null });
  },
}));
