import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  Receipt,
  Building,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { 
  TaxEvolutionChart, 
  MarketplaceDistributionChart, 
  UfDistributionChart 
} from '@/components/dashboard/Charts';
import { TransactionsTable } from '@/components/dashboard/TransactionsTable';
import { TaxSimulator } from '@/components/dashboard/TaxSimulator';
import { ReconciliationTable } from '@/components/dashboard/ReconciliationTable';
import { 
  mockTransactions, 
  mockCredits, 
  mockReconciliation,
  calculateDashboardStats,
  formatCurrency,
} from '@/data/mockData';

const Index = () => {
  const stats = calculateDashboardStats(mockTransactions, mockCredits);

  return (
    <DashboardLayout 
      title="Dashboard Fiscal" 
      subtitle="Visão geral da apuração IVA Dual CBS/IBS"
    >
      {/* KPI Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <KPICard
          title="Faturamento Total"
          value={formatCurrency(stats.totalSales)}
          subtitle={`${stats.transactionCount} transações`}
          icon={DollarSign}
          trend={{ value: stats.growthRate, isPositive: true }}
          delay={0}
        />
        <KPICard
          title="CBS a Pagar"
          value={formatCurrency(stats.totalCbs)}
          subtitle="Contribuição federal 0,9%"
          icon={Building}
          variant="cbs"
          delay={0.1}
        />
        <KPICard
          title="IBS a Pagar"
          value={formatCurrency(stats.totalIbs)}
          subtitle="Imposto estadual 0,1%"
          icon={Percent}
          variant="ibs"
          delay={0.2}
        />
        <KPICard
          title="Créditos Disponíveis"
          value={formatCurrency(stats.totalCredits)}
          subtitle="Para compensação"
          icon={CreditCard}
          variant="success"
          delay={0.3}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        <div className="lg:col-span-2">
          <TaxEvolutionChart />
        </div>
        <MarketplaceDistributionChart />
      </div>

      {/* Second row */}
      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        <UfDistributionChart />
        <div className="lg:col-span-2">
          <TaxSimulator />
        </div>
      </div>

      {/* Tables */}
      <div className="space-y-6">
        <TransactionsTable transactions={mockTransactions} />
        <ReconciliationTable items={mockReconciliation} />
      </div>
    </DashboardLayout>
  );
};

export default Index;
