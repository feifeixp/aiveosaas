
import React from 'react';
import { NAV_ITEMS } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-tr from-primary-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white">
          NR
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">新境 New Realm</h1>
          <p className="text-xs text-slate-500">AI故事引擎 SaaS平台</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-primary-600/10 text-primary-500 border border-primary-500/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-2">剩余算力额度 (Credits)</p>
          <div className="w-full bg-slate-700 h-2 rounded-full mb-2 overflow-hidden">
            <div className="bg-primary-500 h-full w-[70%]"></div>
          </div>
          <p className="text-xs font-mono text-white">8,450 / 12,000</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
