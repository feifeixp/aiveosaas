
import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowLeft, Upload, Image as ImageIcon, Video, CheckCircle, Smartphone, QrCode } from 'lucide-react';
import { MOCK_TEMPLATES } from '../constants';
import { Project } from '../types';

interface ProjectWizardProps {
  onCancel: () => void;
  onFinish: (formData: any) => void;
  onPreview: (projectName: string) => void;
  editingProject?: Project | null;
}

const ProjectWizard: React.FC<ProjectWizardProps> = ({ onCancel, onFinish, onPreview, editingProject }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    duration: '20s',
    pricing: true,
    templateId: '',
    prompt: '',
  });

  // Initialize form data if editing
  useEffect(() => {
    if (editingProject) {
      setFormData({
        name: editingProject.name || '',
        location: editingProject.location || '',
        duration: editingProject.duration || '20s',
        pricing: editingProject.pricing ?? true,
        templateId: editingProject.templateId || '',
        prompt: editingProject.prompt || '',
      });
    }
  }, [editingProject]);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  return (
    <div className="h-full flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
            <button onClick={onCancel} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                <ArrowLeft size={20} className="text-slate-400" />
            </button>
            <div>
                <h2 className="text-2xl font-bold text-white">
                    {editingProject ? '编辑项目' : '创建新项目'}
                </h2>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span className={step >= 1 ? 'text-primary-500' : ''}>1. 基础信息</span>
                    <ChevronRight size={14} />
                    <span className={step >= 2 ? 'text-primary-500' : ''}>2. 选择模板</span>
                    <ChevronRight size={14} />
                    <span className={step >= 3 ? 'text-primary-500' : ''}>3. 上传素材</span>
                    <ChevronRight size={14} />
                    <span className={step >= 4 ? 'text-primary-500' : ''}>4. 发布投放</span>
                </div>
            </div>
        </div>
        {step === 4 && (
             <button 
                onClick={() => onPreview(formData.name || '新项目')}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors border border-slate-600"
             >
                <Smartphone size={18} /> 模拟用户流程
             </button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pr-4">
        
        {/* Step 1: Basic Info */}
        {step === 1 && (
            <div className="max-w-2xl space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">项目名称</label>
                    <input 
                        type="text" 
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                        placeholder="例如：2025夏季音乐节AI互动体验"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">场景地点 / 投放位置</label>
                    <input 
                        type="text" 
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                        placeholder="例如：上海博物馆·入口处"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">视频生成时长</label>
                        <select 
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none"
                            value={formData.duration}
                            onChange={(e) => setFormData({...formData, duration: e.target.value})}
                        >
                            <option value="15s">15 秒 (短视频)</option>
                            <option value="20s">20 秒 (标准)</option>
                            <option value="30s">30 秒 (长视频)</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                         <label className="text-sm font-medium text-slate-300">商业化配置</label>
                         <div className="flex items-center gap-4 bg-slate-900 border border-slate-700 rounded-xl p-3">
                            <input 
                                type="checkbox" 
                                checked={formData.pricing}
                                onChange={(e) => setFormData({...formData, pricing: e.target.checked})}
                                className="w-5 h-5 rounded border-slate-600 text-primary-500 focus:ring-primary-500 bg-slate-800"
                            />
                            <span className="text-sm text-white">开启付费解锁完整版</span>
                         </div>
                    </div>
                </div>
            </div>
        )}

        {/* Step 2: Template Selection */}
        {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MOCK_TEMPLATES.map(template => (
                    <div 
                        key={template.id}
                        onClick={() => setFormData({...formData, templateId: template.id})}
                        className={`group relative rounded-2xl overflow-hidden border-2 cursor-pointer transition-all ${
                            formData.templateId === template.id ? 'border-primary-500 ring-4 ring-primary-500/20' : 'border-slate-700 hover:border-slate-500'
                        }`}
                    >
                        <div className="aspect-[3/4] bg-slate-800 relative">
                             <img src={template.previewImage} alt={template.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                            <h3 className="text-lg font-bold text-white">{template.name}</h3>
                            <p className="text-xs text-slate-300 mb-2">{template.style}</p>
                            <p className="text-xs text-slate-400 line-clamp-2">{template.description}</p>
                        </div>
                        {formData.templateId === template.id && (
                            <div className="absolute top-4 right-4 bg-primary-500 text-white p-1 rounded-full shadow-lg">
                                <CheckCircle size={20} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )}

        {/* Step 3: Assets & Story */}
        {step === 3 && (
            <div className="space-y-8 max-w-3xl">
                {/* File Uploads */}
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">场景参考图 (AI生图用)</label>
                        <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors cursor-pointer">
                            <ImageIcon className="text-slate-500 mb-2" size={32} />
                            <p className="text-sm text-slate-400">上传背景环境照片</p>
                            <p className="text-xs text-slate-600">确保生成角色与您的活动现场融合</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                         <label className="text-sm font-medium text-slate-300">品牌植入 (片头/片尾)</label>
                         <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors cursor-pointer">
                            <Video className="text-slate-500 mb-2" size={32} />
                            <p className="text-sm text-slate-400">上传 Logo 或贴片视频</p>
                            <p className="text-xs text-slate-600">支持带透明通道 (MOV/WebM)</p>
                        </div>
                    </div>
                </div>

                {/* Prompt Config */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">故事主题 / 提示词 (Prompt)</label>
                    <textarea 
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white h-32 focus:ring-2 focus:ring-primary-500 outline-none"
                        placeholder="描述用户将体验的冒险故事。例如：'在一个霓虹闪烁的赛博朋克夜市中寻找失落的神秘芯片...'"
                        value={formData.prompt}
                        onChange={(e) => setFormData({...formData, prompt: e.target.value})}
                    ></textarea>
                     <div className="flex justify-between text-xs text-slate-500">
                        <span>AI 将根据描述自动生成分镜脚本。</span>
                        <button className="text-primary-400 hover:text-primary-300">✨ AI 自动优化提示词</button>
                    </div>
                </div>
            </div>
        )}

        {/* Step 4: Review & Deploy */}
        {step === 4 && (
            <div className="flex flex-col items-center justify-center h-full pb-20">
                <div className="bg-white p-4 rounded-2xl shadow-2xl mb-6">
                    {/* Mock QR Code */}
                    <div className="w-48 h-48 bg-slate-100 flex items-center justify-center">
                         <QrCode size={100} className="text-slate-900" />
                    </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">准备发布！</h3>
                <p className="text-slate-400 text-center max-w-md mb-8">
                    扫描二维码立即测试体验流程。下载可打印物料用于活动现场。
                </p>
                <div className="flex gap-4">
                    <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-white font-medium transition-colors">
                        下载 SVG
                    </button>
                    <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-white font-medium transition-colors">
                        下载海报 PDF
                    </button>
                </div>
            </div>
        )}

      </div>

      {/* Footer Controls */}
      <div className="pt-6 border-t border-slate-800 flex justify-end gap-4 mt-auto">
        {step < 4 ? (
             <>
                <button 
                    onClick={onCancel}
                    className="px-6 py-3 text-slate-400 hover:text-white transition-colors"
                >
                    取消
                </button>
                <button 
                    onClick={handleNext}
                    className="px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-primary-500/20"
                >
                    下一步
                </button>
             </>
        ) : (
            <button 
                onClick={() => onFinish(formData)}
                className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-green-500/20"
            >
                {editingProject ? '保存修改' : '发布项目'}
            </button>
        )}
      </div>
    </div>
  );
};

export default ProjectWizard;
