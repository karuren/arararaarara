// Tipos do sistema fiscal IVA Dual CBS/IBS

export interface Transaction {
  id: string;
  date: string;
  marketplace: 'shopee' | 'mercadolivre' | 'bling' | 'nfe';
  orderId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  freight: number;
  insurance: number;
  ncm: string;
  ufDestino: string;
  status: 'completed' | 'cancelled' | 'pending' | 'refunded';
  // Valores fiscais
  baseCalculo: number;
  cbsValue: number;
  ibsValue: number;
  totalIva: number;
}

export interface TaxRates {
  year: number;
  cbsRate: number; // 2026 = 0.9%
  ibsRate: number; // 2026 = 0.1%
  totalRate: number;
}

export interface CreditEntry {
  id: string;
  date: string;
  supplier: string;
  nfeNumber: string;
  cbsCredit: number;
  ibsCredit: number;
  totalCredit: number;
  status: 'available' | 'compensated' | 'expired';
}

export interface TaxSummary {
  period: string;
  totalSales: number;
  totalBaseCalculo: number;
  cbsDebito: number;
  ibsDebito: number;
  cbsCredito: number;
  ibsCredito: number;
  cbsAPagar: number;
  ibsAPagar: number;
  totalAPagar: number;
}

export interface MarketplaceSummary {
  marketplace: string;
  totalTransactions: number;
  totalSales: number;
  totalCbs: number;
  totalIbs: number;
  percentageOfTotal: number;
}

export interface UfSummary {
  uf: string;
  totalSales: number;
  ibsValue: number;
  transactionCount: number;
}

export interface SimulationResult {
  regime: 'simples' | 'iva_dual';
  faturamento: number;
  aliquotaEfetiva: number;
  impostoTotal: number;
  creditosDisponiveis: number;
  impostoLiquido: number;
}

export interface ReconciliationItem {
  id: string;
  date: string;
  marketplace: string;
  orderId: string;
  expectedValue: number;
  receivedValue: number;
  difference: number;
  status: 'matched' | 'divergent' | 'pending';
}

export interface DashboardStats {
  totalSales: number;
  totalCbs: number;
  totalIbs: number;
  totalCredits: number;
  netTaxPayable: number;
  transactionCount: number;
  averageTicket: number;
  growthRate: number;
}
