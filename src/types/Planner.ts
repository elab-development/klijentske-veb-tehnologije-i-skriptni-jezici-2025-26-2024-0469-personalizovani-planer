export type PlannerTypeId =
  | 'daily'
  | 'weekly'
  | 'yearly'
  | 'monthly'
  | 'student'
  | 'business';

export interface PlannerType {
  id: PlannerTypeId;
  name: string;
  label: string;
  basePrice: number;
  description: string;
  tags: string[];
  preview: 'lines' | 'week' | 'year' | 'month' | 'student' | 'business';
}

export interface PricedOption {
  id: string;
  label: string;
  price: number;
}

export interface ColorOption extends PricedOption {
  colorFrom: string;
  colorTo: string;
}

export interface PaperOption extends PricedOption {
  note: string;
}

export interface PlannerExtra extends PricedOption {
  shortLabel: string;
}

export interface PlannerConfig {
  typeId: PlannerTypeId;
  coverId: string;
  colorId: string;
  formatId: string;
  pages: number;
  paperId: string;
  extraIds: string[];
  year: number;
  businessTimezone: string;
}

export interface PriceBreakdown {
  base: number;
  cover: number;
  color: number;
  format: number;
  pages: number;
  paper: number;
  extras: number;
  total: number;
}

export interface StoredPlanner {
  id: string;
  userId: number;
  createdAt: string;
  typeId: PlannerTypeId;
  typeName: string;
  coverName: string;
  colorName: string;
  colorFrom: string;
  colorTo: string;
  formatName: string;
  pages: number;
  paperName: string;
  extras: string[];
  year: number;
  holidays: PlannerHoliday[];
  businessTimezone?: string;
  businessTime?: BusinessTimeInfo | null;
  price: number;
  priceBreakdown: PriceBreakdown;
}

export interface PlannerHoliday {
  date: string;
  localName: string;
  name: string;
}

export interface BusinessTimeInfo {
  abbreviation: string;
  datetime: string;
  dst: boolean;
  timezone: string;
  utcOffset: string;
  weekNumber: number;
}
