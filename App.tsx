
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import ProjectWizard from './views/ProjectWizard';
import ProjectList from './views/ProjectList';
import MobileSimulator from './components/MobileSimulator';
import { MOCK_PROJECTS } from './constants';
import { Project, ProjectStatus } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showWizard, setShowWizard] = useState(false);
  const [showMobileSim, setShowMobileSim] = useState(false);
  const [previewProjectName, setPreviewProjectName] = useState('');
  
  // State for Projects (initialized with MOCK data)
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Handler for opening the mobile simulator
  const handlePreview = (name: string) => {
    setPreviewProjectName(name);
    setShowMobileSim(true);
  };

  const handleStartCreate = () => {
      setEditingProject(null);
      setShowWizard(true);
  };

  const handleStartEdit = (project: Project) => {
      setEditingProject(project);
      setShowWizard(true);
  };

  const handleWizardFinish = (formData: any) => {
    if (editingProject) {
        // Update existing project
        setProjects(prev => prev.map(p => 
            p.id === editingProject.id 
            ? { ...p, ...formData } 
            : p
        ));
    } else {
        // Create new project
        const newProject: Project = {
            id: `p${Date.now()}`,
            name: formData.name,
            location: formData.location,
            status: ProjectStatus.DRAFT,
            scans: 0,
            conversions: 0,
            revenue: 0,
            thumbnail: 'https://picsum.photos/400/225',
            createdAt: new Date().toLocaleDateString(),
            duration: formData.duration,
            pricing: formData.pricing,
            templateId: formData.templateId,
            prompt: formData.prompt
        };
        setProjects(prev => [newProject, ...prev]);
    }
    setShowWizard(false);
    setEditingProject(null);
    setActiveTab('projects');
  };

  const renderContent = () => {
    if (showWizard) {
      return (
        <ProjectWizard 
            editingProject={editingProject}
            onCancel={() => {
                setShowWizard(false);
                setEditingProject(null);
            }}
            onFinish={handleWizardFinish}
            onPreview={handlePreview}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return (
          <ProjectList 
            projects={projects}
            onCreate={handleStartCreate} 
            onPreview={handlePreview}
            onEdit={handleStartEdit}
          />
        );
      case 'analytics':
        return <div className="text-slate-500 flex items-center justify-center h-[50vh]">详细数据统计模块建设中...</div>;
      default:
        return <div className="text-slate-500 flex items-center justify-center h-[50vh]">模块建设中</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
          setActiveTab(tab);
          setShowWizard(false);
          setEditingProject(null);
      }} />
      
      <main className="flex-1 ml-64 p-8 overflow-x-hidden relative">
        {renderContent()}
      </main>

      {/* C-End Simulator Overlay */}
      {showMobileSim && (
        <MobileSimulator 
            projectName={previewProjectName} 
            onClose={() => setShowMobileSim(false)} 
        />
      )}
    </div>
  );
};

export default App;
