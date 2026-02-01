import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calculator, TrendingUp, TrendingDown, Scale } from 'lucide-react';
import { formatCurrency, formatPercent } from '@/data/mockData';
import { cn } from '@/lib/utils';

// Tabela Simples Nacional 2026 (Anexo I - Comércio)
const simplesNacionalFaixas = [
  { limite: 180000, aliquota: 4.0, deducao: 0 },
  { limite: 360000, aliquota: 7.3, deducao: 5940 },
  { limite: 720000, aliquota: 9.5, deducao: 13860 },
  { limite: 1800000, aliquota: 10.7, deducao: 22500 },
  { limite: 3600000, aliquota: 14.3, deducao: 87300 },
  { limite: 4800000, aliquota: 19.0, deducao: 378000 },
];

function calcularSimplesNacional(faturamento: number): number {
  const faixa = simplesNacionalFaixas.find(f => faturamento <= f.limite) || simplesNacionalFaixas[simplesNacionalFaixas.length - 1];
  const aliquotaEfetiva = ((faturamento * faixa.aliquota / 100) - faixa.deducao) / faturamento;
  return Math.max(0, faturamento * aliquotaEfetiva);
}

function calcularIvaDual(faturamento: number, creditosPercentual: number): { debito: number; credito: number; liquido: number } {
  // 2026: CBS 0.9% + IBS 0.1% = 1%
  const aliquotaTotal = 0.01;
  const debito = faturamento * aliquotaTotal;
  const credito = debito * (creditosPercentual / 100);
  return {
    debito,
    credito,
    liquido: Math.max(0, debito - credito),
  };
}

export function TaxSimulator() {
  const [faturamento, setFaturamento] = useState<number>(100000);
  const [creditosPercentual, setCreditosPercentual] = useState<number>(30);
  const [showResults, setShowResults] = useState(false);

  const simplesTotal = calcularSimplesNacional(faturamento);
  const simplesAliquota = (simplesTotal / faturamento) * 100;
  
  const ivaDual = calcularIvaDual(faturamento, creditosPercentual);
  const ivaAliquota = (ivaDual.liquido / faturamento) * 100;
  
  const economia = simplesTotal - ivaDual.liquido;
  const melhorOpcao = economia > 0 ? 'iva' : 'simples';

  const handleSimulate = () => {
    setShowResults(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            Simulador: Simples Nacional vs IVA Dual
          </CardTitle>
          <CardDescription>
            Compare os regimes tributários para 2026 (CBS 0,9% + IBS 0,1%)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Inputs */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="faturamento">Faturamento Anual (R$)</Label>
              <Input
                id="faturamento"
                type="number"
                value={faturamento}
                onChange={(e) => setFaturamento(Number(e.target.value))}
                placeholder="100000"
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="creditos">Créditos de Entrada (%)</Label>
              <Input
                id="creditos"
                type="number"
                value={creditosPercentual}
                onChange={(e) => setCreditosPercentual(Number(e.target.value))}
                placeholder="30"
                min="0"
                max="100"
                className="font-mono"
              />
              <p className="text-xs text-muted-foreground">
                Percentual estimado de créditos sobre o débito de IVA
              </p>
            </div>
          </div>

          <Button onClick={handleSimulate} className="w-full">
            <Scale className="mr-2 h-4 w-4" />
            Simular Comparativo
          </Button>

          {showResults && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <Separator />
              
              <div className="grid gap-4 md:grid-cols-2">
                {/* Simples Nacional */}
                <div className={cn(
                  'rounded-lg border p-4 space-y-3 transition-all',
                  melhorOpcao === 'simples' 
                    ? 'border-success/50 bg-success/5' 
                    : 'border-border'
                )}>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm">Simples Nacional</h4>
                    {melhorOpcao === 'simples' && (
                      <Badge className="bg-success text-success-foreground text-xs">
                        Melhor opção
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Alíquota efetiva:</span>
                      <span className="font-medium">{simplesAliquota.toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Imposto total:</span>
                      <span className="font-bold text-lg">{formatCurrency(simplesTotal)}</span>
                    </div>
                  </div>
                </div>

                {/* IVA Dual */}
                <div className={cn(
                  'rounded-lg border p-4 space-y-3 transition-all',
                  melhorOpcao === 'iva' 
                    ? 'border-success/50 bg-success/5' 
                    : 'border-border'
                )}>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm">IVA Dual (2026)</h4>
                    {melhorOpcao === 'iva' && (
                      <Badge className="bg-success text-success-foreground text-xs">
                        Melhor opção
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Débito (CBS+IBS):</span>
                      <span className="font-medium">{formatCurrency(ivaDual.debito)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Créditos:</span>
                      <span className="font-medium text-success">- {formatCurrency(ivaDual.credito)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Imposto líquido:</span>
                      <span className="font-bold text-lg">{formatCurrency(ivaDual.liquido)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Alíquota efetiva:</span>
                      <span className="font-medium">{ivaAliquota.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resultado */}
              <div className={cn(
                'rounded-lg p-4 flex items-center justify-between',
                economia > 0 ? 'bg-success/10' : 'bg-warning/10'
              )}>
                <div className="flex items-center gap-2">
                  {economia > 0 ? (
                    <TrendingDown className="h-5 w-5 text-success" />
                  ) : (
                    <TrendingUp className="h-5 w-5 text-warning" />
                  )}
                  <span className="font-medium">
                    {economia > 0 
                      ? 'Economia com IVA Dual:' 
                      : 'Economia com Simples Nacional:'}
                  </span>
                </div>
                <span className={cn(
                  'font-bold text-lg',
                  economia > 0 ? 'text-success' : 'text-warning'
                )}>
                  {formatCurrency(Math.abs(economia))}
                </span>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                * Simulação baseada nas alíquotas de 2026 (fase de transição). 
                Consulte um contador para análise personalizada.
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
