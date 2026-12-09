export type VisualMode = 'preset' | 'svg' | 'image';
export type ActionMode = 'section' | 'external' | 'none';
export type OrgCategory = 'Kepala UPT' | 'Admin' | 'Koordinator' | 'Teknisi' | 'Anggota';
export type AvatarKind = 'adrian' | 'clara' | 'rafi' | 'nadia' | 'dimas';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  newTab: boolean;
}

export interface NavCtaConfig {
  enabled: boolean;
  label: string;
  href: string;
  newTab: boolean;
}

export interface DemoNavigation {
  brandText: string;
  links: NavLinkItem[];
  cta: NavCtaConfig;
}

export interface DemoAbout {
  heroEyebrow: string;
  heroDescription: string;
  heroPrimaryCta: NavCtaConfig;
  heroSecondaryCta: NavCtaConfig;
  divisions: string[];
  tentangLine1: string;
  tentangLine2: string;
  uptDefinition: string;
  uptHighlights: string[];
}

export interface DemoPillar {
  id: string;
  index: string;
  title: string;
  lead: string;
  points: string[];
  tone: 'light' | 'dark';
  visualMode: VisualMode;
  visual: 'student' | 'infra' | 'competency';
  customSvg: string;
  imageUrl: string;
}

export interface DemoFacility {
  id: string;
  index: string;
  title: string;
  short: string;
  status: string;
  capacity: string;
  description: string;
  highlights: string[];
  visualMode: VisualMode;
  visual: 'compute' | 'iot' | 'network' | 'fabrication';
  customSvg: string;
  imageUrl: string;
  actionMode: ActionMode;
  actionLabel: string;
  actionHref: string;
  actionNewTab: boolean;
}

export interface DemoProcessStep {
  id: string;
  index: string;
  title: string;
  body: string;
  meta: string;
}

export interface DemoProcess {
  headingLine1: string;
  headingLine2: string;
  description: string;
  steps: DemoProcessStep[];
}

export interface DemoMetric {
  id: string;
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  note: string;
  visualMode: VisualMode;
  visual: 'computers' | 'rooms' | 'people' | 'uptime';
  customSvg: string;
  imageUrl: string;
}

export interface DemoAchievements {
  description: string;
  metrics: DemoMetric[];
}

export interface AvatarPalette {
  bg: string;
  skin: string;
  hair: string;
  top: string;
  accent: string;
}

export interface DemoTeamMember {
  id: string;
  name: string;
  role: string;
  category: OrgCategory;
  location: string;
  bio: string;
  research: string[];
  email: string;
  tilt: number;
  drop: number;
  palette: AvatarPalette;
  avatar: AvatarKind;
  imageUrl?: string;
}

export interface DemoOrgMember {
  id: string;
  name: string;
  identity: string;
  role: string;
  category: OrgCategory;
  division: string;
  period: string;
  status: 'Aktif';
  avatar: AvatarKind;
  palette: AvatarPalette;
  imageUrl?: string;
}

export interface DemoDb {
  navigation: DemoNavigation;
  about: DemoAbout;
  pillars: DemoPillar[];
  facilities: DemoFacility[];
  process: DemoProcess;
  achievements: DemoAchievements;
  team: DemoTeamMember[];
  organizationMembers: DemoOrgMember[];
}

export const DEFAULT_DEMO_DB: DemoDb;
export function getDemoDb(): DemoDb;
export function saveDemoDb(nextDb: DemoDb): DemoDb;
export function resetDemoDb(): DemoDb;
export function hasCustomDemoDb(): boolean;
export function subscribeDemoDb(listener: (db: DemoDb) => void): () => void;
export function exportDemoDbJson(): string;
