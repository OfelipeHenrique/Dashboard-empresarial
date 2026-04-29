import { subDays, subMonths, format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

export type Period = '7d' | '30d' | '90d' | '12m';

export interface KPI {
  title: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  suffix?: string;
  prefix?: string;
}

export interface ChartData {
  label: string;
  value: number;
  previousValue: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  goal: number;
  current: number;
  sales: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  sales: number;
  status: 'trending' | 'stable' | 'dropping';
  growth: number;
}

export interface Activity {
  id: string;
  user: string;
  product: string;
  value: number;
  timestamp: Date;
  avatar: string;
}

const CATEGORIES = [
  { name: 'Eletrônicos', color: '#3B82F6' },
  { name: 'Móveis', color: '#10B981' },
  { name: 'Vestuário', color: '#F59E0B' },
  { name: 'Beleza', color: '#EF4444' },
  { name: 'Esportes', color: '#8B5CF6' },
];

const SELLERS: Seller[] = [
  { id: '1', name: 'Ana Silva', avatar: 'AS', goal: 50000, current: 42000, sales: 124 },
  { id: '2', name: 'Bruno Costa', avatar: 'BC', goal: 45000, current: 48000, sales: 142 },
  { id: '3', name: 'Carla Dias', avatar: 'CD', goal: 60000, current: 35000, sales: 88 },
  { id: '4', name: 'Diego Lima', avatar: 'DL', goal: 40000, current: 41000, sales: 115 },
  { id: '5', name: 'Elena Souza', avatar: 'ES', goal: 55000, current: 52000, sales: 136 },
  { id: '6', name: 'Fabio Melo', avatar: 'FM', goal: 48000, current: 28000, sales: 72 },
];

const PRODUCTS: Product[] = [
  { id: '1', name: 'Smartphone Galaxy S24', category: 'Eletrônicos', sales: 12000, status: 'trending', growth: 15.4 },
  { id: '2', name: 'Cadeira Gamer Pro', category: 'Móveis', sales: 8500, status: 'stable', growth: 2.1 },
  { id: '3', name: 'Notebook Macbook Air', category: 'Eletrônicos', sales: 25000, status: 'trending', growth: 8.7 },
  { id: '4', name: 'Tênis Running Air', category: 'Esportes', sales: 4200, status: 'dropping', growth: -5.2 },
  { id: '5', name: 'Smartwatch V3', category: 'Eletrônicos', sales: 3800, status: 'stable', growth: 0.5 },
  { id: '6', name: 'Kit Home Office', category: 'Móveis', sales: 7100, status: 'trending', growth: 12.3 },
];

export function generateDashboardData(period: Period) {
  const now = new Date();
  let days: number;
  let interval: 'day' | 'month';

  switch (period) {
    case '7d': days = 7; interval = 'day'; break;
    case '30d': days = 30; interval = 'day'; break;
    case '90d': days = 90; interval = 'day'; break;
    case '12m': days = 365; interval = 'month'; break;
  }

  // KPIs
  const kpis: KPI[] = [
    { title: 'Receita Total', value: 1245000, change: 12.5, trend: 'up', prefix: 'R$ ' },
    { title: 'Pedidos', value: 3420, change: 8.2, trend: 'up' },
    { title: 'Ticket Médio', value: 364.04, change: -2.4, trend: 'down', prefix: 'R$ ' },
    { title: 'Taxa de Conversão', value: 3.2, change: 0.5, trend: 'up', suffix: '%' },
  ];

  // Chart Data
  const chartData: ChartData[] = [];
  if (interval === 'day') {
    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(now, i);
      chartData.push({
        label: format(date, 'dd/MM'),
        value: Math.floor(Math.random() * 5000) + 2000,
        previousValue: Math.floor(Math.random() * 4000) + 1500,
      });
    }
  } else {
    for (let i = 11; i >= 0; i--) {
      const date = subMonths(now, i);
      chartData.push({
        label: format(date, 'MMM'),
        value: Math.floor(Math.random() * 150000) + 80000,
        previousValue: Math.floor(Math.random() * 120000) + 70000,
      });
    }
  }

  // Categories
  const categoryData: CategoryData[] = CATEGORIES.map(cat => ({
    ...cat,
    value: Math.floor(Math.random() * 50000) + 10000,
  }));

  // Activity
  const activities: Activity[] = Array.from({ length: 10 }).map((_, i) => ({
    id: `act-${i}`,
    user: ['João Silva', 'Maria Santos', 'Carlos Lima', 'Fernanda Oliveira'][Math.floor(Math.random() * 4)],
    product: PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)].name,
    value: Math.floor(Math.random() * 2000) + 100,
    timestamp: subDays(now, Math.random() * 5),
    avatar: ['JS', 'MS', 'CL', 'FO'][Math.floor(Math.random() * 4)],
  })).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  // Regional (Heatmap simulation)
  const regions = [
    { id: 'sudeste', name: 'Sudeste', value: 45, color: '#1E40AF' },
    { id: 'sul', name: 'Sul', value: 25, color: '#2563EB' },
    { id: 'nordeste', name: 'Nordeste', value: 15, color: '#3B82F6' },
    { id: 'centro-oeste', name: 'Centro-Oeste', value: 10, color: '#60A5FA' },
    { id: 'norte', name: 'Norte', value: 5, color: '#93C5FD' },
  ];

  return { kpis, chartData, categoryData, sellers: SELLERS, products: PRODUCTS, activities, regions };
}
