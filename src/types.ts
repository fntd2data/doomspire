export interface FrameData {
  id: string;
  title: string;
  version: string;
  content: string[];
}

export interface CategoryData {
  id: string;
  title: string;
  version: string;
  order: number;
  frames: FrameData[];
}

export interface GameInfo {
  name: string;
  description: string;
  version: string;
}

export interface SiteConfig {
  password: string;
  info: GameInfo;
  categories: CategoryData[];
}
