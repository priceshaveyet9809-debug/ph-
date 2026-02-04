
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  type: 'long' | 'short';
  thumb?: string;
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  youtubeId: string;
  gradient: string;
  popular?: boolean;
  cta?: string;
}

export interface ChannelItem {
  id: string;
  name: string;
  description: string;
  link: string;
  icon: any; // using any to support lucide-react components or string identifiers
  stats: string;
  bgClass?: string;
  textClass?: string;
  iconBg?: string;
  cta?: string;
}
