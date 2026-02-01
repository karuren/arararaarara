import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const monthlyData = [
  { month: 'Jan', cbs: 1200, ibs: 133, total: 1333 },
  { month: 'Fev', cbs: 1450, ibs: 161, total: 1611 },
  { month: 'Mar', cbs: 1380, ibs: 153, total: 1533 },
  { month: 'Abr', cbs: 1520, ibs: 169, total: 1689 },
  { month: 'Mai', cbs: 1680, ibs: 187, total: 1867 },
  { month: 'Jun', cbs: 1890, ibs: 210, total: 2100 },
];

const marketplaceData = [
  { name: 'Shopee', value: 45, color: 'hsl(24, 95%, 53%)' },
  { name: 'Mercado Livre', value: 35, color: 'hsl(48, 96%, 53%)' },
  { name: 'Bling', value: 12, color: 'hsl(var(--primary))' },
  { name: 'NF-e', value: 8, color: 'hsl(var(--cbs))' },
];

const ufData = [
  { uf: 'SP', ibs: 450 },
  { uf: 'RJ', ibs: 280 },
  { uf: 'MG', ibs: 220 },
  { uf: 'PR', ibs: 180 },
  { uf: 'BA', ibs: 150 },
  { uf: 'RS', ibs: 120 },
];

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

function ChartCard({ title, children, delay = 0 }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  );
}

export function TaxEvolutionChart() {
  return (
    <ChartCard title="Evolução CBS/IBS 2026" delay={0.2}>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="cbsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--cbs))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--cbs))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ibsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--ibs))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--ibs))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="month" 
              className="text-xs fill-muted-foreground"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              className="text-xs fill-muted-foreground"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `R$ ${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`R$ ${value.toFixed(2)}`, '']}
            />
            <Area
              type="monotone"
              dataKey="cbs"
              name="CBS"
              stroke="hsl(var(--cbs))"
              strokeWidth={2}
              fill="url(#cbsGradient)"
            />
            <Area
              type="monotone"
              dataKey="ibs"
              name="IBS"
              stroke="hsl(var(--ibs))"
              strokeWidth={2}
              fill="url(#ibsGradient)"
            />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function MarketplaceDistributionChart() {
  return (
    <ChartCard title="Vendas por Marketplace" delay={0.3}>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={marketplaceData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {marketplaceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`${value}%`, '']}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-xs text-muted-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function UfDistributionChart() {
  return (
    <ChartCard title="IBS por UF de Destino" delay={0.4}>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ufData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="uf" 
              className="text-xs fill-muted-foreground"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              className="text-xs fill-muted-foreground"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `R$ ${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'IBS']}
            />
            <Bar 
              dataKey="ibs" 
              fill="hsl(var(--ibs))" 
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
