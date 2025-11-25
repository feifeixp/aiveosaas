
import { Project, ProjectStatus, Template, VideoStyle, AnalyticsData } from './types';
import { LayoutDashboard, FolderPlus, PieChart, Users, Settings } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: '数据看板', icon: LayoutDashboard },
  { id: 'projects', label: '项目管理', icon: FolderPlus },
  { id: 'analytics', label: '数据统计', icon: PieChart },
  { id: 'customers', label: '客户管理 (B端)', icon: Users },
  { id: 'settings', label: '系统设置', icon: Settings },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: '2025 龙年嘉年华·冒险篇',
    location: '上海博物馆·东馆',
    status: ProjectStatus.PUBLISHED,
    scans: 12450,
    conversions: 850,
    revenue: 42500,
    thumbnail: 'https://picsum.photos/id/1/400/225',
    createdAt: '2024-10-15',
    duration: '20s',
    pricing: true,
    templateId: 't1',
    prompt: '用户化身为古代探险家，在神秘的博物馆奇妙夜中寻找失落的龙之宝藏。',
  },
  {
    id: 'p2',
    name: '霓虹都市·快闪活动',
    location: '成都远洋太古里',
    status: ProjectStatus.PUBLISHED,
    scans: 5300,
    conversions: 320,
    revenue: 16000,
    thumbnail: 'https://picsum.photos/id/2/400/225',
    createdAt: '2024-11-01',
    duration: '15s',
    pricing: true,
    templateId: 't2',
    prompt: '赛博朋克风格的未来城市，霓虹灯光下的极速追逐。',
  },
  {
    id: 'p3',
    name: '秦兵马俑·时空之旅',
    location: '西安·大唐不夜城',
    status: ProjectStatus.DRAFT,
    scans: 0,
    conversions: 0,
    revenue: 0,
    thumbnail: 'https://picsum.photos/id/3/400/225',
    createdAt: '2024-12-10',
    duration: '30s',
    pricing: false,
    templateId: 't1',
    prompt: '穿越回秦朝，体验大秦帝国的恢弘气势。',
  },
];

export const MOCK_TEMPLATES: Template[] = [
  {
    id: 't1',
    name: '大唐盛世',
    style: VideoStyle.TRADITIONAL,
    previewImage: 'https://picsum.photos/id/10/300/400',
    description: '金碧辉煌的唐风元素，丝绸质感，适合文博与国潮活动。',
  },
  {
    id: 't2',
    name: '赛博边界',
    style: VideoStyle.CYBERPUNK,
    previewImage: 'https://picsum.photos/id/11/300/400',
    description: '霓虹灯光、雨夜街道与高科技装备叠加，适合潮流商业活动。',
  },
  {
    id: 't3',
    name: '吉卜力之梦',
    style: VideoStyle.ANIME,
    previewImage: 'https://picsum.photos/id/12/300/400',
    description: '温柔的手绘动画风格，色彩明快，适合亲子家庭类活动。',
  },
];

export const MOCK_ANALYTICS: AnalyticsData[] = [
  { date: '周一', scans: 120, videos: 40, revenue: 2000 },
  { date: '周二', scans: 240, videos: 80, revenue: 4000 },
  { date: '周三', scans: 180, videos: 60, revenue: 3000 },
  { date: '周四', scans: 320, videos: 110, revenue: 5500 },
  { date: '周五', scans: 450, videos: 150, revenue: 7500 },
  { date: '周六', scans: 600, videos: 200, revenue: 10000 },
  { date: '周日', scans: 550, videos: 180, revenue: 9000 },
];
