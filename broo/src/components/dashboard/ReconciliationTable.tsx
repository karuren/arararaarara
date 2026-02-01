import { motion } from 'framer-motion';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ReconciliationItem } from '@/types/fiscal';
import { formatCurrency } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface ReconciliationTableProps {
  items: ReconciliationItem[];
}

const statusConfig = {
  matched: {
    label: 'Conciliado',
    icon: CheckCircle,
    className: 'bg-success/10 text-success border-success/20',
  },
  divergent: {
    label: 'Divergente',
    icon: AlertTriangle,
    className: 'bg-destructive/10 text-destructive border-destructive/20',
  },
  pending: {
    label: 'Pendente',
    icon: Clock,
    className: 'bg-warning/10 text-warning border-warning/20',
  },
};

export function ReconciliationTable({ items }: ReconciliationTableProps) {
  const divergentCount = items.filter(i => i.status === 'divergent').length;
  const totalDifference = items.reduce((sum, i) => sum + Math.abs(i.difference), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-base font-semibold">
                Conciliação de Split de Pagamento
              </CardTitle>
              <CardDescription className="mt-1">
                Comparativo entre valor esperado e recebido dos marketplaces
              </CardDescription>
            </div>
            <div className="flex gap-2">
              {divergentCount > 0 && (
                <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                  {divergentCount} divergência{divergentCount > 1 ? 's' : ''}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead className="text-xs font-semibold text-muted-foreground">Data</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Marketplace</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Pedido</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground text-right">Esperado</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground text-right">Recebido</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground text-right">Diferença</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item, index) => {
                  const config = statusConfig[item.status];
                  const StatusIcon = config.icon;
                  
                  return (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                      className={cn(
                        'table-row-hover border-border/50',
                        item.status === 'divergent' && 'bg-destructive/5'
                      )}
                    >
                      <TableCell className="text-sm">
                        {new Date(item.date).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-sm font-medium">
                        {item.marketplace}
                      </TableCell>
                      <TableCell className="text-sm font-mono text-muted-foreground">
                        {item.orderId}
                      </TableCell>
                      <TableCell className="text-sm text-right font-medium">
                        {formatCurrency(item.expectedValue)}
                      </TableCell>
                      <TableCell className="text-sm text-right font-medium">
                        {formatCurrency(item.receivedValue)}
                      </TableCell>
                      <TableCell className={cn(
                        'text-sm text-right font-medium',
                        item.difference < 0 ? 'text-destructive' : 'text-success'
                      )}>
                        {formatCurrency(item.difference)}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline" 
                          className={cn('text-xs font-medium gap-1', config.className)}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {config.label}
                        </Badge>
                      </TableCell>
                    </motion.tr>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          {/* Summary footer */}
          <div className="border-t border-border/50 px-4 py-3 bg-muted/30">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Total de diferenças identificadas:
              </span>
              <span className="font-semibold text-destructive">
                {formatCurrency(totalDifference)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
