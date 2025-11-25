
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { QrCode, TrendingUp, Users, DollarSign } from 'lucide-react';
import { MOCK_ANALYTICS, MOCK_PROJECTS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
            <h2 className="text-2xl font-bold text-white">数据看板</h2>
            <p className="text-slate-400">欢迎回来，超级管理员。</p>
        </div>
        <div className="bg-slate-800 p-1 rounded-lg flex text-sm">
            <button className="px-3 py-1 bg-slate-700 text-white rounded shadow">近7天</button>
            <button className="px-3 py-1 text-slate-400 hover:text-white">近30天</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><QrCode size={20} /></div>
                <span className="text-green-400 text-xs font-medium flex items-center gap-1"><TrendingUp size={12} /> +12%</span>
            </div>
            <p className="text-slate-400 text-sm">总扫码人数</p>
            <p className="text-2xl font-bold text-white">24,592</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500"><Users size={20} /></div>
                <span className="text-green-400 text-xs font-medium flex items-center gap-1"><TrendingUp size={12} /> +5%</span>
            </div>
            <p className="text-slate-400 text-sm">总转化 (付费/生成)</p>
            <p className="text-2xl font-bold text-white">1,840</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500"><DollarSign size={20} /></div>
                <span className="text-green-400 text-xs font-medium flex items-center gap-1"><TrendingUp size={12} /> +24%</span>
            </div>
            <p className="text-slate-400 text-sm">总营收 (CNY)</p>
            <p className="text-2xl font-bold text-white">¥92,400</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500"><TrendingUp size={20} /></div>
                <span className="text-slate-500 text-xs font-medium">Avg</span>
            </div>
            <p className="text-slate-400 text-sm">平均转化率</p>
            <p className="text-2xl font-bold text-white">7.5%</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-6">营收与流量趋势</h3>
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_ANALYTICS}>
                    <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `¥${value}`} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                        itemStyle={{ color: '#e2e8f0' }}
                    />
                    <Area type="monotone" dataKey="revenue" name="营收" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    <Area type="monotone" dataKey="scans" name="扫码量" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScans)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-700">
            <h3 className="text-lg font-bold text-white">活跃项目</h3>
        </div>
        <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-800 text-slate-200 uppercase font-medium">
                <tr>
                    <th className="px-6 py-4">项目名称 (Project)</th>
                    <th className="px-6 py-4">状态 (Status)</th>
                    <th className="px-6 py-4 text-right">扫码量 (Scans)</th>
                    <th className="px-6 py-4 text-right">营收 (Revenue)</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
                {MOCK_PROJECTS.map(project => (
                    <tr key={project.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                                <img src={project.thumbnail} className="w-10 h-10 rounded-lg object-cover" alt="" />
                                <div>
                                    <p className="text-white font-medium">{project.name}</p>
                                    <p className="text-xs">{project.location}</p>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                                project.status === '已发布' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                                {project.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">{project.scans.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right font-mono text-white">¥{project.revenue.toLocaleString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
