import { 
  Transaction, 
  TaxRates, 
  CreditEntry, 
  TaxSummary, 
  MarketplaceSummary, 
  UfSummary,
  DashboardStats,
  ReconciliationItem
} from '@/types/fiscal';

// Alíquotas por ano (transição 2026-2033)
export const TAX_RATES: Record<number, TaxRates> = {
  2026: { year: 2026, cbsRate: 0.009, ibsRate: 0.001, totalRate: 0.01 },
  2027: { year: 2027, cbsRate: 0.079, ibsRate: 0.009, totalRate: 0.088 },
  2028: { year: 2028, cbsRate: 0.079, ibsRate: 0.009, totalRate: 0.088 },
  2029: { year: 2029, cbsRate: 0.088, ibsRate: 0.044, totalRate: 0.132 },
  2030: { year: 2030, cbsRate: 0.088, ibsRate: 0.088, totalRate: 0.176 },
  2031: { year: 2031, cbsRate: 0.088, ibsRate: 0.132, totalRate: 0.22 },
  2032: { year: 2032, cbsRate: 0.088, ibsRate: 0.176, totalRate: 0.264 },
  2033: { year: 2033, cbsRate: 0.088, ibsRate: 0.22, totalRate: 0.308 },
};

// Dados mock para demonstração
export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2026-01-15',
    marketplace: 'shopee',
    orderId: 'SHP-2026-001234',
    productName: 'Capa de Celular Premium',
    quantity: 2,
    unitPrice: 49.90,
    freight: 12.50,
    insurance: 0,
    ncm: '39269090',
    ufDestino: 'SP',
    status: 'completed',
    baseCalculo: 112.30,
    cbsValue: 1.01,
    ibsValue: 0.11,
    totalIva: 1.12,
  },
  {
    id: '2',
    date: '2026-01-15',
    marketplace: 'mercadolivre',
    orderId: 'ML-2026-005678',
    productName: 'Fone de Ouvido Bluetooth',
    quantity: 1,
    unitPrice: 189.00,
    freight: 0,
    insurance: 5.00,
    ncm: '85183000',
    ufDestino: 'RJ',
    status: 'completed',
    baseCalculo: 194.00,
    cbsValue: 1.75,
    ibsValue: 0.19,
    totalIva: 1.94,
  },
  {
    id: '3',
    date: '2026-01-14',
    marketplace: 'shopee',
    orderId: 'SHP-2026-001235',
    productName: 'Carregador Turbo 65W',
    quantity: 3,
    unitPrice: 79.90,
    freight: 15.00,
    insurance: 0,
    ncm: '85044090',
    ufDestino: 'MG',
    status: 'completed',
    baseCalculo: 254.70,
    cbsValue: 2.29,
    ibsValue: 0.25,
    totalIva: 2.55,
  },
  {
    id: '4',
    date: '2026-01-14',
    marketplace: 'bling',
    orderId: 'BL-2026-000123',
    productName: 'Mouse Gamer RGB',
    quantity: 1,
    unitPrice: 299.00,
    freight: 18.90,
    insurance: 8.00,
    ncm: '84716060',
    ufDestino: 'SP',
    status: 'completed',
    baseCalculo: 325.90,
    cbsValue: 2.93,
    ibsValue: 0.33,
    totalIva: 3.26,
  },
  {
    id: '5',
    date: '2026-01-13',
    marketplace: 'mercadolivre',
    orderId: 'ML-2026-005679',
    productName: 'Teclado Mecânico',
    quantity: 1,
    unitPrice: 450.00,
    freight: 25.00,
    insurance: 10.00,
    ncm: '84716070',
    ufDestino: 'PR',
    status: 'cancelled',
    baseCalculo: 485.00,
    cbsValue: 0,
    ibsValue: 0,
    totalIva: 0,
  },
  {
    id: '6',
    date: '2026-01-13',
    marketplace: 'nfe',
    orderId: 'NFE-000001234',
    productName: 'Kit Periféricos Gamer',
    quantity: 2,
    unitPrice: 599.00,
    freight: 35.00,
    insurance: 15.00,
    ncm: '84716090',
    ufDestino: 'BA',
    status: 'completed',
    baseCalculo: 1248.00,
    cbsValue: 11.23,
    ibsValue: 1.25,
    totalIva: 12.48,
  },
  {
    id: '7',
    date: '2026-01-12',
    marketplace: 'shopee',
    orderId: 'SHP-2026-001236',
    productName: 'Película de Vidro',
    quantity: 5,
    unitPrice: 19.90,
    freight: 8.00,
    insurance: 0,
    ncm: '70071900',
    ufDestino: 'CE',
    status: 'completed',
    baseCalculo: 107.50,
    cbsValue: 0.97,
    ibsValue: 0.11,
    totalIva: 1.08,
  },
  {
    id: '8',
    date: '2026-01-12',
    marketplace: 'mercadolivre',
    orderId: 'ML-2026-005680',
    productName: 'Webcam Full HD',
    quantity: 1,
    unitPrice: 379.00,
    freight: 0,
    insurance: 8.00,
    ncm: '85258029',
    ufDestino: 'RS',
    status: 'completed',
    baseCalculo: 387.00,
    cbsValue: 3.48,
    ibsValue: 0.39,
    totalIva: 3.87,
  },
];

export const mockCredits: CreditEntry[] = [
  {
    id: '1',
    date: '2026-01-10',
    supplier: 'Distribuidora Tech LTDA',
    nfeNumber: '000123456',
    cbsCredit: 45.00,
    ibsCredit: 5.00,
    totalCredit: 50.00,
    status: 'available',
  },
  {
    id: '2',
    date: '2026-01-08',
    supplier: 'Atacado Digital ME',
    nfeNumber: '000789012',
    cbsCredit: 28.50,
    ibsCredit: 3.17,
    totalCredit: 31.67,
    status: 'available',
  },
  {
    id: '3',
    date: '2026-01-05',
    supplier: 'Importadora Connect',
    nfeNumber: '000345678',
    cbsCredit: 120.00,
    ibsCredit: 13.33,
    totalCredit: 133.33,
    status: 'compensated',
  },
];

export const mockReconciliation: ReconciliationItem[] = [
  {
    id: '1',
    date: '2026-01-15',
    marketplace: 'Shopee',
    orderId: 'SHP-2026-001234',
    expectedValue: 112.30,
    receivedValue: 101.07,
    difference: -11.23,
    status: 'matched',
  },
  {
    id: '2',
    date: '2026-01-15',
    marketplace: 'Mercado Livre',
    orderId: 'ML-2026-005678',
    expectedValue: 194.00,
    receivedValue: 164.90,
    difference: -29.10,
    status: 'divergent',
  },
  {
    id: '3',
    date: '2026-01-14',
    marketplace: 'Shopee',
    orderId: 'SHP-2026-001235',
    expectedValue: 254.70,
    receivedValue: 229.23,
    difference: -25.47,
    status: 'matched',
  },
];

// Funções de cálculo
export function calculateDashboardStats(transactions: Transaction[], credits: CreditEntry[]): DashboardStats {
  const completedTransactions = transactions.filter(t => t.status === 'completed');
  
  const totalSales = completedTransactions.reduce((sum, t) => sum + t.baseCalculo, 0);
  const totalCbs = completedTransactions.reduce((sum, t) => sum + t.cbsValue, 0);
  const totalIbs = completedTransactions.reduce((sum, t) => sum + t.ibsValue, 0);
  const totalCredits = credits
    .filter(c => c.status === 'available')
    .reduce((sum, c) => sum + c.totalCredit, 0);
  
  return {
    totalSales,
    totalCbs,
    totalIbs,
    totalCredits,
    netTaxPayable: Math.max(0, totalCbs + totalIbs - totalCredits),
    transactionCount: completedTransactions.length,
    averageTicket: totalSales / completedTransactions.length || 0,
    growthRate: 12.5, // Mock growth rate
  };
}

export function getMarketplaceSummary(transactions: Transaction[]): MarketplaceSummary[] {
  const completed = transactions.filter(t => t.status === 'completed');
  const totalSales = completed.reduce((sum, t) => sum + t.baseCalculo, 0);
  
  const grouped = completed.reduce((acc, t) => {
    if (!acc[t.marketplace]) {
      acc[t.marketplace] = { totalSales: 0, totalCbs: 0, totalIbs: 0, count: 0 };
    }
    acc[t.marketplace].totalSales += t.baseCalculo;
    acc[t.marketplace].totalCbs += t.cbsValue;
    acc[t.marketplace].totalIbs += t.ibsValue;
    acc[t.marketplace].count += 1;
    return acc;
  }, {} as Record<string, { totalSales: number; totalCbs: number; totalIbs: number; count: number }>);

  return Object.entries(grouped).map(([marketplace, data]) => ({
    marketplace,
    totalTransactions: data.count,
    totalSales: data.totalSales,
    totalCbs: data.totalCbs,
    totalIbs: data.totalIbs,
    percentageOfTotal: (data.totalSales / totalSales) * 100,
  }));
}

export function getUfSummary(transactions: Transaction[]): UfSummary[] {
  const completed = transactions.filter(t => t.status === 'completed');
  
  const grouped = completed.reduce((acc, t) => {
    if (!acc[t.ufDestino]) {
      acc[t.ufDestino] = { totalSales: 0, ibsValue: 0, count: 0 };
    }
    acc[t.ufDestino].totalSales += t.baseCalculo;
    acc[t.ufDestino].ibsValue += t.ibsValue;
    acc[t.ufDestino].count += 1;
    return acc;
  }, {} as Record<string, { totalSales: number; ibsValue: number; count: number }>);

  return Object.entries(grouped)
    .map(([uf, data]) => ({
      uf,
      totalSales: data.totalSales,
      ibsValue: data.ibsValue,
      transactionCount: data.count,
    }))
    .sort((a, b) => b.totalSales - a.totalSales);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

export function getMarketplaceLabel(marketplace: string): string {
  const labels: Record<string, string> = {
    shopee: 'Shopee',
    mercadolivre: 'Mercado Livre',
    bling: 'Bling',
    nfe: 'NF-e XML',
  };
  return labels[marketplace] || marketplace;
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    completed: 'Concluída',
    cancelled: 'Cancelada',
    pending: 'Pendente',
    refunded: 'Estornada',
    matched: 'Conciliado',
    divergent: 'Divergente',
    available: 'Disponível',
    compensated: 'Compensado',
    expired: 'Expirado',
  };
  return labels[status] || status;
}
