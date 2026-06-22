import type {
  ColorOption,
  PaperOption,
  PlannerConfig,
  PlannerExtra,
  PlannerType,
  PlannerTypeId,
  PricedOption,
} from '../types/Planner';

export const plannerTypes: PlannerType[] = [
  {
    id: 'daily',
    name: 'Dnevni planer',
    label: 'Dnevni',
    basePrice: 1490,
    tags: ['Dnevni', 'Satnica'],
    preview: 'lines',
    description:
      'Savršen za one koji planiraju sat po sat. Sadrži jutarnju rutinu, prioritete, prostor za beleške i dnevnu refleksiju.',
  },
  {
    id: 'weekly',
    name: 'Nedeljni planer',
    label: 'Nedeljni',
    basePrice: 1890,
    tags: ['Nedeljni', 'Bestseler'],
    preview: 'week',
    description:
      'Pregled cele nedelje na jednom mestu. Idealan za balansiranje posla i privatnog života uz sedmični pregled zadataka.',
  },
  {
    id: 'yearly',
    name: 'Godišnji planer',
    label: 'Godišnji',
    basePrice: 2290,
    tags: ['Godišnji', 'Praznici'],
    preview: 'year',
    description:
      'Planer za celu godinu sa pregledom meseci, ciljevima i praznicima za Srbiju koji se povlače iz eksternog API-ja.',
  },
  {
    id: 'monthly',
    name: 'Mesečni planer',
    label: 'Mesečni',
    basePrice: 1690,
    tags: ['Mesečni', 'Pregled ciljeva'],
    preview: 'month',
    description:
      'Savršen pregled celog meseca sa prostorom za mesečne ciljeve, praćenje navika i najvažnije datume.',
  },
  {
    id: 'student',
    name: 'Studentski planer',
    label: 'Studentski',
    basePrice: 1390,
    tags: ['Studentski', 'Ispiti i predavanja'],
    preview: 'student',
    description:
      'Prilagođen akademskom životu: rasporedi predavanja, ispitni rokovi, literatura i praćenje studijskih ciljeva.',
  },
  {
    id: 'business',
    name: 'Poslovni planer',
    label: 'Poslovni',
    basePrice: 2490,
    tags: ['Poslovni', 'Vremenske zone'],
    preview: 'business',
    description:
      'Profesionalni planer za ambiciozne ljude: kvartalni ciljevi, praćenje projekata, budžet, ključne metrike i poslovna vremenska zona.',
  },
];

export const coverOptions: PricedOption[] = [
  { id: 'botanical', label: 'Botanički', price: 0 },
  { id: 'minimal', label: 'Minimalni', price: 0 },
  { id: 'green', label: 'Zeleni botanički', price: 100 },
  { id: 'geometric', label: 'Geometrijski', price: 100 },
  { id: 'dark', label: 'Tamni elegantni', price: 150 },
  { id: 'gold', label: 'Zlatni luksuzni', price: 250 },
];

export const colorOptions: ColorOption[] = [
  {
    id: 'blush',
    label: 'Roze blush',
    colorFrom: '#F2D7D0',
    colorTo: '#E8C4BB',
    price: 0,
  },
  {
    id: 'lavender',
    label: 'Svetla lavanda',
    colorFrom: '#DDD5F0',
    colorTo: '#C4B5E8',
    price: 0,
  },
  {
    id: 'sage',
    label: 'Sage zelena',
    colorFrom: '#D4E6D4',
    colorTo: '#A8C8A8',
    price: 0,
  },
  {
    id: 'sky',
    label: 'Nebesko plava',
    colorFrom: '#D0E4F0',
    colorTo: '#90C4E0',
    price: 0,
  },
  {
    id: 'gold',
    label: 'Zlatna',
    colorFrom: '#F0D9A8',
    colorTo: '#D4A853',
    price: 150,
  },
  {
    id: 'rose',
    label: 'Ružičasta',
    colorFrom: '#F8C8CC',
    colorTo: '#F09098',
    price: 100,
  },
  {
    id: 'mint',
    label: 'Mint',
    colorFrom: '#C8F0E8',
    colorTo: '#90D8C4',
    price: 100,
  },
  {
    id: 'dark',
    label: 'Tamna',
    colorFrom: '#4A3C38',
    colorTo: '#2C2420',
    price: 150,
  },
];

export const formatOptions: PricedOption[] = [
  { id: 'A5', label: 'A5 148 x 210 mm', price: 0 },
  { id: 'B5', label: 'B5 176 x 250 mm', price: 100 },
  { id: 'A4', label: 'A4 210 x 297 mm', price: 200 },
];

export const paperOptions: PaperOption[] = [
  { id: 'standard', label: 'Standardni 80g', note: 'Mat beli papir', price: 0 },
  { id: 'premium', label: 'Premium 90g', note: 'Deblji papir', price: 150 },
  { id: 'cream', label: 'Krem ton 90g', note: 'Topla nijansa', price: 200 },
  { id: 'recycled', label: 'Reciklirani 85g', note: 'Ekološki izbor', price: 100 },
];

export const extraOptions: PlannerExtra[] = [
  { id: 'stickers', label: 'Nalepnice', shortLabel: 'Nalepnice', price: 200 },
  {
    id: 'quotes',
    label: 'Motivacioni citati',
    shortLabel: 'Citati',
    price: 150,
  },
  {
    id: 'goals',
    label: 'Prostor za ciljeve',
    shortLabel: 'Ciljevi',
    price: 100,
  },
  {
    id: 'budget',
    label: 'Budžet tracker',
    shortLabel: 'Budžet',
    price: 250,
  },
  {
    id: 'habits',
    label: 'Tracker navika',
    shortLabel: 'Navike',
    price: 150,
  },
  {
    id: 'monthly-review',
    label: 'Mesečni rezime',
    shortLabel: 'Rezime',
    price: 100,
  },
];

export const businessTimezoneOptions = [
  {
    timezone: 'Europe/Belgrade',
    label: 'Beograd',
    note: 'Srbija i region',
  },
  {
    timezone: 'Europe/London',
    label: 'London',
    note: 'UK saradnja',
  },
  {
    timezone: 'America/New_York',
    label: 'Njujork',
    note: 'Istočna obala SAD',
  },
  {
    timezone: 'Asia/Dubai',
    label: 'Dubai',
    note: 'Bliski istok',
  },
  {
    timezone: 'Asia/Tokyo',
    label: 'Tokio',
    note: 'Azijsko tržište',
  },
];

export const defaultPlannerConfig = (
  typeId: PlannerTypeId = 'weekly',
): PlannerConfig => ({
  typeId,
  coverId: 'botanical',
  colorId: 'blush',
  formatId: 'A5',
  pages: typeId === 'yearly' ? 240 : 120,
  paperId: 'standard',
  extraIds: [],
  year: new Date().getFullYear(),
  businessTimezone: 'Europe/Belgrade',
});

export const findPlannerType = (typeId: string | null): PlannerType =>
  plannerTypes.find((plannerType) => plannerType.id === typeId) ??
  plannerTypes[1];

export const getOptionById = <T extends PricedOption>(
  options: T[],
  optionId: string,
): T => options.find((option) => option.id === optionId) ?? options[0];
