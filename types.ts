
export enum ProjectStatus {
  DRAFT = '草稿',
  PUBLISHED = '已发布',
  ARCHIVED = '已归档'
}

export enum VideoStyle {
  REALISTIC = '写实风格',
  CYBERPUNK = '赛博朋克',
  ANIME = '日漫二次元',
  TRADITIONAL = '国风水墨'
}

export interface Project {
  id: string;
  name: string;
  location: string;
  status: ProjectStatus;
  scans: number;
  conversions: number;
  revenue: number;
  thumbnail: string;
  createdAt: string;
  
  // Editable fields
  duration?: string;
  pricing?: boolean;
  templateId?: string;
  prompt?: string;
}

export interface Template {
  id: string;
  name: string;
  style: VideoStyle;
  previewImage: string;
  description: string;
}

export interface AnalyticsData {
  date: string;
  scans: number;
  videos: number;
  revenue: number;
}
