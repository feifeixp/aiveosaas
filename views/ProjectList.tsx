
import React, { useState } from 'react';
import { 
  Plus, Search, Filter, MoreHorizontal, 
  Eye, BarChart2, QrCode, Edit, Trash2,
  Calendar, MapPin
} from 'lucide-react';
import { Project, ProjectStatus } from '../types';

interface ProjectListProps {
  projects: Project[];
  onCreate: () => void;
  onPreview: (projectName: string) => void;
  onEdit: (project: Project) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onCreate, onPreview, onEdit }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Filter logic
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">项目管理</h2>
          <p className="text-slate-400 text-sm">管理您的所有活动项目、监控状态与营收数据。</p>
        </div>
        <button 
            onClick={onCreate}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-primary-500/20 active:scale-95"
        >
            <Plus size={18} /> 新建项目
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
                type="text" 
                placeholder="搜索项目名称或地点..." 
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 pl-10 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={18} className="text-slate-500" />
            <select 
                className="bg-slate-900 border border-slate-700 text-slate-200 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
            >
                <option value="all">全部状态</option>
                <option value={ProjectStatus.PUBLISHED}>{ProjectStatus.PUBLISHED}</option>
                <option value={ProjectStatus.DRAFT}>{ProjectStatus.DRAFT}</option>
                <option value={ProjectStatus.ARCHIVED}>{ProjectStatus.ARCHIVED}</option>
            </select>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
                <div key={project.id} className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-500 transition-all duration-300 group flex flex-col">
                    {/* Thumbnail Area */}
                    <div className="h-48 bg-slate-900 relative overflow-hidden">
                        <img 
                            src={project.thumbnail} 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                            alt={project.name} 
                        />
                        <div className="absolute top-3 right-3 flex gap-2">
                             <span className={`px-2.5 py-1 rounded-md text-xs font-bold backdrop-blur-md border border-white/10 shadow-sm ${
                                project.status === ProjectStatus.PUBLISHED ? 'bg-green-500/80 text-white' : 
                                project.status === ProjectStatus.DRAFT ? 'bg-yellow-500/80 text-white' : 'bg-slate-500/80 text-white'
                            }`}>
                                {project.status}
                             </span>
                        </div>
                        {/* Hover Overlay Actions */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px]">
                            <button 
                                onClick={(e) => { e.stopPropagation(); onPreview(project.name); }}
                                className="p-3 bg-white text-slate-900 rounded-full hover:bg-primary-500 hover:text-white transition-colors tooltip"
                                title="模拟预览"
                            >
                                <Eye size={20} />
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); onEdit(project); }}
                                className="p-3 bg-white text-slate-900 rounded-full hover:bg-primary-500 hover:text-white transition-colors" 
                                title="编辑项目"
                            >
                                <Edit size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-5 flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold text-white leading-tight group-hover:text-primary-400 transition-colors cursor-pointer">
                                {project.name}
                            </h3>
                            <button className="text-slate-500 hover:text-white">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>
                        
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                            <MapPin size={12} /> {project.location}
                            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                            <Calendar size={12} /> {project.createdAt}
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-5 bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                            <div>
                                <p className="text-xs text-slate-500 mb-1">总营收</p>
                                <p className="text-sm font-bold text-green-400 font-mono">¥{project.revenue.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">扫码量</p>
                                <p className="text-sm font-bold text-white font-mono">{project.scans.toLocaleString()}</p>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-auto flex border-t border-slate-700 pt-4 gap-2">
                            <button className="flex-1 flex items-center justify-center gap-2 text-sm text-slate-300 hover:text-white py-2 hover:bg-slate-700 rounded-lg transition-colors">
                                <BarChart2 size={16} /> 数据
                            </button>
                            <div className="w-px bg-slate-700 h-6 my-auto"></div>
                            <button className="flex-1 flex items-center justify-center gap-2 text-sm text-slate-300 hover:text-white py-2 hover:bg-slate-700 rounded-lg transition-colors">
                                <QrCode size={16} /> 投放码
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-slate-800/30 border border-dashed border-slate-700 rounded-2xl">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <Search className="text-slate-500" size={32} />
            </div>
            <h3 className="text-lg font-medium text-white mb-1">未找到相关项目</h3>
            <p className="text-slate-500 text-sm">尝试调整搜索词或筛选状态</p>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
