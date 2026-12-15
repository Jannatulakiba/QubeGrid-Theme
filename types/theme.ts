export type EditorTab = "general" | "header" | "hero" | "products" | "footer";

export type PreviewMode = "desktop" | "mobile";

export type FontOptionId = "space-grotesk-figtree" | "inter" | "dm-mono";

export interface NavItem {
  id: string;
  label: string;
  url: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface GeneralConfig {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: FontOptionId;
}

export interface HeaderConfig {
  logoUrl: string;
  navItems: NavItem[];
  showAnnouncement: boolean;
}

export interface HeroConfig {
  heading: string;
  subheading: string;
  imageUrl: string;
  buttonText: string;
  buttonUrl: string;
  enabled: boolean;
}

export interface ProductsConfig {
  heading: string;
  count: number;
  selectedIds: string[];
  enabled: boolean;
}

export interface FooterConfig {
  description: string;
  socialLinks: SocialLink[];
  copyright: string;
}

export interface ThemeConfig {
  general: GeneralConfig;
  header: HeaderConfig;
  hero: HeroConfig;
  products: ProductsConfig;
  footer: FooterConfig;
}

export interface Product {
  id: string;
  title: string;
  price: string;
  spec: string;
  imageUrl: string;
}
