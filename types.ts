export interface KPI {
  label: string;
  value: string | number;
  change?: string; // e.g., "+6p"
  trend?: 'up' | 'down' | 'neutral';
  subtext?: string;
}

export interface ChartDataPoint {
  name: string;
  value?: number;
  target?: number;
  [key: string]: string | number | undefined;
}

export interface DistributionData {
  period: string;
  promoters: number;
  neutrals: number;
  detractors: number;
}

export interface FeedbackItem {
  rank: number;
  title: string;
  description: string;
  impact?: string; // e.g. "+3p"
}

export type Priority = 'MUST' | 'SHOULD' | 'COULD' | 'WONT';

export interface ActionPlanItem {
  id: string;
  issue: string; // The pain point
  action: string; // The solution
  priority: Priority; // MoSCoW
  owner?: string; // e.g., "Infra", "Coordenação"
}

export interface DashboardSectionData {
  id: string;
  title: string;
  kpis: KPI[];
  npsHistory: ChartDataPoint[];
  npsByPeriod?: ChartDataPoint[]; // New field for breakdown by Period/Level
  comparativeNPS?: ChartDataPoint[]; // For BU comparison
  distribution: DistributionData[];
  positives: FeedbackItem[];
  negatives: FeedbackItem[];
  actionPlans: ActionPlanItem[];
  highlights: string[];
}

export enum ViewType {
  GLOBAL = 'GLOBAL',
  GRAD_ODONTO = 'GRAD_ODONTO',
  GRAD_MEDICINA = 'GRAD_MEDICINA',
  POS_ODONTO = 'POS_ODONTO',
  POS_MEDICINA = 'POS_MEDICINA'
}