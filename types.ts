
export interface BannerConfig {
  title: string;
  subtitle: string;
  primaryColor: string; // Yellow/Orange
  secondaryColor: string; // Dark Gray/Navy
  accentColor: string; // Icon color
  showGrid: boolean;
  showIsometric: boolean;
  showAngleCut: boolean;
  iconOpacity: number;
}

export enum TechIcon {
  Azure = 'Azure',
  DotNet = 'DotNet',
  React = 'React',
  CSharp = 'CSharp',
  Angular = 'Angular',
  RestApi = 'RestApi',
  GitHub = 'GitHub',
  DevOps = 'DevOps',
  Functions = 'Functions',
  Copilot = 'Copilot',
  ServiceApp = 'ServiceApp',
  Cicd = 'Cicd'
}
