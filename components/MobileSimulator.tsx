
import React, { useState, useEffect } from 'react';
import { Smartphone, X, Upload, Check, Wand2, Play, Lock, ChevronRight } from 'lucide-react';

interface MobileSimulatorProps {
  onClose: () => void;
  projectName: string;
}

const MobileSimulator: React.FC<MobileSimulatorProps> = ({ onClose, projectName }) => {
  const [step, setStep] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<number | null>(null);

  // Auto advance loading states
  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        setLoading(false);
        setStep((prev) => prev + 1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  const handleUpload = () => {
    setLoading(true); // Simulating upload & analysis
  };

  const handleGenerate = () => {
    setLoading(true); // Simulating video generation
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -right-12 top-0 text-white/50 hover:text-white transition-colors"
        >
          <X size={32} />
        </button>

        {/* Phone Frame */}
        <div className="w-[360px] h-[720px] bg-black border-[12px] border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col">
          {/* Status Bar Mock */}
          <div className="h-6 bg-black w-full flex justify-between items-center px-6 pt-2">
            <span className="text-[10px] text-white font-medium">9:41</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-white rounded-full opacity-20"></div>
              <div className="w-3 h-3 bg-white rounded-full opacity-20"></div>
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="flex-1 overflow-y-auto bg-slate-900 text-white relative">
            
            {/* Step 0: Landing */}
            {step === 0 && !loading && (
              <div className="h-full flex flex-col relative">
                <div className="absolute inset-0 z-0 opacity-40">
                    <img src="https://picsum.photos/400/800" className="w-full h-full object-cover" alt="Background" />
                </div>
                <div className="relative z-10 flex-1 flex flex-col justify-end p-6 bg-gradient-to-t from-slate-900 to-transparent">
                  <span className="inline-block px-3 py-1 bg-primary-500/80 rounded-full text-xs font-bold w-fit mb-4">
                    AI 故事体验
                  </span>
                  <h2 className="text-3xl font-bold mb-2">{projectName}</h2>
                  <p className="text-slate-300 text-sm mb-8">
                    走进传说。立即将您的照片转化为电影级角色。
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
                  >
                    开启旅程 <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 1: Upload */}
            {step === 1 && !loading && (
              <div className="h-full p-6 flex flex-col">
                <h3 className="text-xl font-bold mb-2">上传自拍</h3>
                <p className="text-slate-400 text-sm mb-8">我们需要一张清晰的正面照片来生成您的角色。</p>
                
                <div 
                  onClick={handleUpload}
                  className="border-2 border-dashed border-slate-700 rounded-2xl flex-1 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800/50 transition-colors"
                >
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                    <Upload className="text-primary-500" />
                  </div>
                  <p className="font-medium">点击上传</p>
                  <p className="text-xs text-slate-500 mt-2">支持 JPG, PNG 格式</p>
                </div>
                <p className="text-xs text-slate-600 text-center mt-6">
                  您的照片将安全处理并在生成后自动删除。
                </p>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 className="text-xl font-bold animate-pulse">
                   {step === 1 ? '正在分析面部特征...' : '正在渲染 4K 视频...'}
                </h3>
                <p className="text-slate-400 text-sm mt-2">
                  {step === 1 ? '正在为您创建数字分身。' : '正在应用光照、物理效果和配乐。'}
                </p>
              </div>
            )}

            {/* Step 2: Select Style */}
            {step === 2 && !loading && (
              <div className="h-full p-6 flex flex-col">
                <h3 className="text-xl font-bold mb-4">选择你的主角形象</h3>
                <div className="flex-1 grid grid-rows-3 gap-4">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      onClick={() => setSelectedStyle(i)}
                      className={`relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                        selectedStyle === i ? 'border-primary-500 ring-2 ring-primary-500/50' : 'border-transparent'
                      }`}
                    >
                      <img src={`https://picsum.photos/400/20${i}`} className="w-full h-full object-cover" alt="Style" />
                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                        <span className="text-sm font-bold">风格选项 {i + 1}</span>
                      </div>
                      {selectedStyle === i && (
                        <div className="absolute top-3 right-3 bg-primary-500 text-white p-1 rounded-full">
                          <Check size={16} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  disabled={selectedStyle === null}
                  onClick={handleGenerate}
                  className="w-full mt-4 bg-primary-600 disabled:bg-slate-800 disabled:text-slate-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  生成视频 <Wand2 size={18} />
                </button>
              </div>
            )}

            {/* Step 3: Result & Paywall */}
            {step === 3 && !loading && (
              <div className="h-full flex flex-col">
                <div className="relative flex-1 bg-black">
                    {/* Fake Video Player */}
                    <img src="https://picsum.photos/400/600" className="w-full h-full object-cover opacity-60" alt="Video Preview" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                            <Play fill="white" className="ml-1 text-white" />
                        </div>
                    </div>
                    {/* Watermark */}
                    <div className="absolute top-4 left-4 text-white/30 font-bold text-2xl rotate-12">PREVIEW</div>
                </div>

                <div className="bg-slate-800 p-6 rounded-t-3xl -mt-6 relative z-10 border-t border-slate-700">
                    <h3 className="text-lg font-bold mb-2">解锁完整影片</h3>
                    <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-sm text-slate-300">
                            <Check size={16} className="text-green-400" /> <span>去除水印</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-300">
                            <Check size={16} className="text-green-400" /> <span>1080p 高清画质</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-300">
                            <Check size={16} className="text-green-400" /> <span>延长至 60 秒完整版</span>
                        </div>
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all">
                       <Lock size={16} /> 立即解锁 ¥9.90
                    </button>
                    <button className="w-full mt-3 text-slate-400 text-sm py-2">
                        下载低清预览版
                    </button>
                </div>
              </div>
            )}

          </div>

          {/* Home Indicator */}
          <div className="h-5 bg-black w-full flex justify-center pt-2">
            <div className="w-1/3 h-1 bg-white rounded-full opacity-30"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileSimulator;
