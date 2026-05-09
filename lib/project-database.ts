// In-memory project database
// In production, this would be a real database like PostgreSQL

export interface Project {
  id: string;
  title: string;
  abstraction: string;
  mechanism: string;
  domain?: string;
  keywords?: string[];
  createdAt: string;
  createdBy: string; // admin id
}

// Mock database
let projectDatabase: Project[] = [
  {
    id: '1',
    title: 'Machine Learning Framework',
    abstraction: 'A framework for building and training machine learning models with automated hyperparameter tuning',
    mechanism: 'Uses gradient descent and neural networks for optimization',
    domain: 'AI/ML',
    keywords: ['machine learning', 'neural networks', 'deep learning'],
    createdAt: new Date().toISOString(),
    createdBy: 'admin1',
  },
  {
    id: '2',
    title: 'Real-time Data Analytics Platform',
    abstraction: 'Platform for processing and visualizing streaming data with real-time dashboards',
    mechanism: 'Event-driven architecture using message queues and stream processing',
    domain: 'Data',
    keywords: ['analytics', 'streaming', 'real-time', 'dashboards'],
    createdAt: new Date().toISOString(),
    createdBy: 'admin1',
  },
];

export function getAllProjects(): Project[] {
  return projectDatabase;
}

export function addProject(project: Omit<Project, 'id' | 'createdAt'>): Project {
  const newProject: Project = {
    ...project,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
  };
  projectDatabase.push(newProject);
  return newProject;
}

export function addProjectsFromCSV(projects: Omit<Project, 'id' | 'createdAt'>[]): Project[] {
  const newProjects = projects.map(project => ({
    ...project,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
  }));
  projectDatabase.push(...newProjects);
  return newProjects;
}

export function searchProjects(query: string): Project[] {
  const lowerQuery = query.toLowerCase();
  return projectDatabase.filter(
    project =>
      project.title.toLowerCase().includes(lowerQuery) ||
      project.abstraction.toLowerCase().includes(lowerQuery) ||
      project.mechanism.toLowerCase().includes(lowerQuery) ||
      project.domain?.toLowerCase().includes(lowerQuery) ||
      project.keywords?.some(k => k.toLowerCase().includes(lowerQuery))
  );
}

export function deleteProject(id: string): boolean {
  const index = projectDatabase.findIndex(p => p.id === id);
  if (index > -1) {
    projectDatabase.splice(index, 1);
    return true;
  }
  return false;
}

export function updateProject(id: string, updates: Partial<Project>): Project | null {
  const project = projectDatabase.find(p => p.id === id);
  if (project) {
    Object.assign(project, updates);
    return project;
  }
  return null;
}
