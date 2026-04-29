import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Bell,
  Search,
  Moon,
  Sun,
  MoreVertical,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Map as MapIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { cn, formatCurrency, formatNumber, formatPercent } from './lib/utils';
import { generateDashboardData, Period, KPI, ChartData, CategoryData, Seller, Product, Activity } from './data';

// --- Components ---

const Sidebar = ({ collapsed, setCollapsed, activeTab, setActiveTab }: { 
  collapsed: boolean; 
  setCollapsed: (v: boolean) => void;
  activeTab: string;
  setActiveTab: (t: string) => void;
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sales', label: 'Vendas', icon: ShoppingCart },
    { id: 'customers', label: 'Clientes', icon: Users },
    { id: 'reports', label: 'Relatórios', icon: BarChart3 },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      className="fixed left-0 top-0 h-full bg-surface-card border-r border-surface-border z-50 overflow-hidden flex flex-col"
    >
      <div className={cn("p-4 flex items-center justify-between h-16", collapsed ? "justify-center" : "")}>
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-primary w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">Sales<span className="text-primary">Hub</span></span>
          </motion.div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <TrendingUp className="text-primary w-5 h-5" />
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative",
              activeTab === item.id 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-text-muted hover:bg-surface-bg hover:text-text-main"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
            {collapsed && (
              <div className="absolute left-full ml-4 px-2 py-1 bg-text-main text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-surface-border">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg text-text-muted hover:bg-surface-bg hover:text-text-main transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.aside>
  );
};

const Header = ({ 
  period, 
  setPeriod, 
  darkMode, 
  setDarkMode, 
  isSidebarCollapsed 
}: { 
  period: Period; 
  setPeriod: (p: Period) => void;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
  isSidebarCollapsed: boolean;
}) => {
  return (
    <header 
      className={cn(
        "fixed top-0 right-0 h-16 bg-surface-bg border-b border-surface-border z-40 transition-all duration-300",
        isSidebarCollapsed ? "left-[72px]" : "left-[240px]"
      )}
    >
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative group hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Pesquisar transações..." 
              className="bg-surface-card border border-surface-border focus:border-primary/50 outline-none rounded-lg pl-9 pr-4 py-1.5 text-sm w-72 transition-all text-text-main"
            />
          </div>
          <div className="h-6 w-[1px] bg-surface-border hidden md:block"></div>
          <div className="flex bg-surface-card border border-surface-border p-1 rounded-full gap-1">
            {(['7d', '30d', '90d', '12m'] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "px-3 py-1 text-[11px] font-semibold rounded-full transition-all uppercase tracking-wider",
                  period === p 
                    ? "bg-primary text-white shadow-sm" 
                    : "text-text-muted hover:text-text-main"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Pesquisar..." 
              className="bg-surface-bg border border-transparent focus:border-primary/50 focus:bg-surface-card outline-none rounded-full pl-9 pr-4 py-2 text-sm w-64 transition-all"
            />
          </div>
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-surface-bg text-text-muted transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button className="p-2 rounded-full hover:bg-surface-bg text-text-muted transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-surface-card"></span>
          </button>

          <div className="h-8 w-[1px] bg-surface-border"></div>

          <div className="flex items-center gap-3 ml-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-text-main">Felipe Henrique</p>
              <p className="text-xs text-text-muted">Administrador</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
              FH
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const KPICard = ({ kpi }: { kpi: KPI }) => {
  const isUp = kpi.trend === 'up';
  
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-surface-card p-5 rounded-xl border border-surface-border premium-shadow transition-all group"
    >
      <div className="flex justify-between items-start mb-3">
        <p className="text-[12px] font-medium text-text-muted uppercase tracking-wider">{kpi.title}</p>
        <div className={cn(
          "text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5",
          isUp ? "text-success bg-success/10" : "text-danger bg-danger/10"
        )}>
          {isUp ? '▲' : '▼'} {Math.abs(kpi.change)}%
        </div>
      </div>
      
      <div className="flex items-baseline gap-2">
        <h3 className="text-xl font-bold text-text-main">
          {kpi.prefix}{formatNumber(kpi.value)}{kpi.suffix}
        </h3>
      </div>
      
      <p className="text-[11px] text-text-muted mt-3">vs. período anterior</p>
    </motion.div>
  );
};

const RevenueChart = ({ data }: { data: ChartData[] }) => {
  return (
    <div className="bg-surface-card p-6 rounded-2xl border border-surface-border premium-shadow h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-semibold text-lg text-text-main">Visão Geral de Receita</h3>
          <p className="text-sm text-text-muted">Desempenho financeiro no período selecionado</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-surface-bg border border-surface-border rounded-lg text-text-muted hover:text-text-main transition-all">
            <Download className="w-3.5 h-3.5" />
            Exportar
          </button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--surface-border)" />
            <XAxis 
              dataKey="label" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              tickFormatter={(v) => `R$ ${v >= 1000 ? v/1000 + 'k' : v}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--surface-card)', 
                borderColor: 'var(--surface-border)',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                color: 'var(--text-main)'
              }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              name="Receita Atual"
              stroke="var(--primary)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              animationDuration={1500}
            />
            <Area 
              type="monotone" 
              dataKey="previousValue" 
              name="Receita Anterior"
              stroke="var(--text-muted)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="transparent" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const CategoryChart = ({ data, onSelect }: { data: CategoryData[], onSelect: (cat: string) => void }) => {
  return (
    <div className="bg-surface-card p-6 rounded-2xl border border-surface-border premium-shadow h-full flex flex-col">
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-text-main">Vendas por Categoria</h3>
        <p className="text-sm text-text-muted">Distribuição percentual do faturamento</p>
      </div>
      
      <div className="flex-1 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-full h-[200px] flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                onClick={(data) => onSelect(data.name)}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} cursor="pointer" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--surface-card)', 
                  borderColor: 'var(--surface-border)',
                  borderRadius: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex flex-col gap-3 w-full sm:w-auto">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
              <div className="flex-1 flex justify-between gap-8">
                <span className="text-sm font-medium text-text-main">{item.name}</span>
                <span className="text-sm text-text-muted">{formatCurrency(item.value)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SellersTable = ({ sellers }: { sellers: Seller[] }) => {
  const [sortField, setSortField] = useState<keyof Seller>('sales');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedSellers = [...sellers].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    return sortOrder === 'desc' 
      ? (valA < valB ? 1 : -1)
      : (valA > valB ? 1 : -1);
  });

  const toggleSort = (field: keyof Seller) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="bg-surface-card p-6 rounded-2xl border border-surface-border premium-shadow overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg text-text-main">Ranking de Vendedores</h3>
        <button className="p-2 hover:bg-surface-bg rounded-lg text-text-muted transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-surface-border">
              <th className="pb-4 font-medium text-text-muted text-sm px-2">Vendedor</th>
              <th 
                className="pb-4 font-medium text-text-muted text-sm px-2 cursor-pointer hover:text-text-main"
                onClick={() => toggleSort('goal')}
              >
                Meta
              </th>
              <th 
                className="pb-4 font-medium text-text-muted text-sm px-2 cursor-pointer hover:text-text-main"
                onClick={() => toggleSort('current')}
              >
                Realizado
              </th>
              <th className="pb-4 font-medium text-text-muted text-sm px-2">Progresso</th>
              <th 
                className="pb-4 font-medium text-text-muted text-sm px-2 cursor-pointer hover:text-text-main text-right"
                onClick={() => toggleSort('sales')}
              >
                Vendas
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {sortedSellers.map((seller) => {
              const percent = Math.min(100, (seller.current / seller.goal) * 100);
              return (
                <tr key={seller.id} className="group hover:bg-surface-bg/50 transition-colors">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                        {seller.avatar}
                      </div>
                      <span className="font-medium text-sm text-text-main">{seller.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-text-muted">{formatCurrency(seller.goal)}</td>
                  <td className="py-4 px-2 text-sm text-text-main font-medium">{formatCurrency(seller.current)}</td>
                  <td className="py-4 px-2 min-w-[120px]">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-text-muted">
                        <span>{percent.toFixed(0)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-bg rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            percent >= 100 ? "bg-success" : percent > 70 ? "bg-primary" : "bg-warning"
                          )}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-right text-text-main font-bold">{seller.sales}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const RegionalMap = ({ regions }: { regions: any[] }) => {
  return (
    <div className="bg-surface-card p-6 rounded-2xl border border-surface-border premium-shadow h-full">
      <h3 className="font-semibold text-lg text-text-main mb-6">Desempenho Regional</h3>
      
      <div className="flex flex-col gap-6">
        {/* Simple Heatmap Indicator */}
        <div className="relative aspect-[4/3] bg-surface-bg rounded-xl p-4 flex items-center justify-center overflow-hidden">
          <MapIcon className="w-32 h-32 text-text-muted/20" />
          <div className="absolute inset-0 flex flex-wrap gap-4 p-4 content-center justify-center">
            {regions.map((region) => (
              <motion.div
                key={region.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                style={{ 
                  width: `${region.value * 2.5}px`, 
                  height: `${region.value * 2.5}px`,
                  backgroundColor: region.color
                }}
                className="rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-lg shadow-black/10 cursor-pointer"
              >
                {region.value}%
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {regions.map((region) => (
            <div key={region.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: region.color }}></div>
                <span className="text-text-muted">{region.name}</span>
              </div>
              <span className="font-bold text-text-main">{region.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ActivityFeed = ({ activities }: { activities: Activity[] }) => {
  return (
    <div className="bg-surface-card p-6 rounded-2xl border border-surface-border premium-shadow h-full flex flex-col">
      <h3 className="font-semibold text-lg text-text-main mb-4">Atividade Recente</h3>
      <div className="flex-1 space-y-4 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
        {activities.map((act) => (
          <div key={act.id} className="flex gap-4 p-3 rounded-xl hover:bg-surface-bg transition-colors">
            <div className="w-10 h-10 rounded-full bg-surface-bg border border-surface-border flex items-center justify-center font-bold text-xs text-text-muted shrink-0">
              {act.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-main truncate">{act.user}</p>
              <p className="text-xs text-text-muted truncate">Comprou <span className="text-primary font-medium">{act.product}</span></p>
              <p className="text-[10px] text-text-muted/60 mt-1">
                {formatDistanceToNow(act.timestamp, { addSuffix: true, locale: ptBR })}
              </p>
            </div>
            <div className="text-sm font-bold text-text-main">
              {formatCurrency(act.value)}
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full py-2 text-xs font-semibold text-primary hover:bg-primary/5 rounded-lg transition-colors">
        Ver todo o histórico
      </button>
    </div>
  );
};

const ProductsList = ({ products }: { products: Product[] }) => {
  return (
    <div className="bg-surface-card p-6 rounded-2xl border border-surface-border premium-shadow">
      <h3 className="font-semibold text-lg text-text-main mb-6">Produtos em Destaque</h3>
      <div className="space-y-6">
        {products.slice(0, 5).map((product) => (
          <div key={product.id} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text-main group-hover:text-primary transition-colors cursor-pointer capitalize">
                  {product.name}
                </span>
                <span className="text-xs text-text-muted">{product.category}</span>
              </div>
              <div className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                product.status === 'trending' ? "bg-success/10 text-success" : 
                product.status === 'stable' ? "bg-warning/10 text-warning" : "bg-danger/10 text-danger"
              )}>
                {product.status === 'trending' ? 'Em alta' : 
                 product.status === 'stable' ? 'Estável' : 'Em queda'}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-1.5 bg-surface-bg rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(product.sales / 30000) * 100}%` }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
              <span className="text-xs font-bold text-text-main min-w-[70px] text-right">
                {formatCurrency(product.sales)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [period, setPeriod] = useState<Period>('30d');
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('nexus-dark-mode');
    return saved ? JSON.parse(saved) : true;
  });
  const [data, setData] = useState(() => generateDashboardData(period));
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    localStorage.setItem('nexus-dark-mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Initial load animation delay
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  useEffect(() => {
    // Regenerate data when period changes (simulating API call)
    setData(generateDashboardData(period));
  }, [period]);

  const handleExport = () => {
    alert('Relatório exportado com sucesso! (Simulação)');
  };

  const handleCategoryFilter = (cat: string) => {
    console.log('Filtrando por categoria:', cat);
    // In a real app, this would update state to filter tables/other charts
  };

  return (
    <div className="min-h-screen bg-surface-bg flex">
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <div className={cn(
        "flex-1 flex flex-col transition-all duration-300 min-w-0",
        collapsed ? "pl-[72px]" : "pl-[240px]"
      )}>
        <Header 
          period={period} 
          setPeriod={setPeriod} 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          isSidebarCollapsed={collapsed}
        />

        <main className="flex-1 mt-16 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={period + activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-[1600px] mx-auto space-y-8"
            >
              {/* Context Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-text-main">
                    Bem-vindo de volta, Felipe
                  </h2>
                  <p className="text-text-muted">
                    Aqui está o que está acontecendo com suas vendas hoje.
                  </p>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-surface-card border border-surface-border rounded-xl text-text-main hover:bg-surface-bg transition-all font-medium text-sm">
                    <Filter className="w-4 h-4" />
                    Filtros
                  </button>
                  <button 
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-medium text-sm shadow-md shadow-primary/20"
                  >
                    <Download className="w-4 h-4" />
                    Gerar PDF
                  </button>
                </div>
              </div>

              {/* KPI Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.kpis.map((kpi, idx) => (
                  <KPICard key={kpi.title} kpi={kpi} />
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                  <RevenueChart data={data.chartData} />
                </div>
                <div className="xl:col-span-1">
                  <CategoryChart data={data.categoryData} onSelect={handleCategoryFilter} />
                </div>
              </div>

              {/* Middle Section */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                  <SellersTable sellers={data.sellers} />
                </div>
                <div className="xl:col-span-1">
                  <ProductsList products={data.products} />
                </div>
              </div>

              {/* Bottom Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
                <div className="xl:col-span-1">
                  <RegionalMap regions={data.regions} />
                </div>
                <div className="xl:col-span-2">
                  <ActivityFeed activities={data.activities} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
