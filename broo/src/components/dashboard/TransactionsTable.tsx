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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Transaction } from '@/types/fiscal';
import { formatCurrency, getMarketplaceLabel, getStatusLabel } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface TransactionsTableProps {
  transactions: Transaction[];
}

const marketplaceColors: Record<string, string> = {
  shopee: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  mercadolivre: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  bling: 'bg-primary/10 text-primary border-primary/20',
  nfe: 'bg-cbs/10 text-cbs border-cbs/20',
};

const statusColors: Record<string, string> = {
  completed: 'bg-success/10 text-success border-success/20',
  cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
  pending: 'bg-warning/10 text-warning border-warning/20',
  refunded: 'bg-muted text-muted-foreground border-border',
};

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center justify-between">
            <span>Transações Recentes</span>
            <Badge variant="secondary" className="font-normal">
              {transactions.length} registros
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead className="text-xs font-semibold text-muted-foreground">Data</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Marketplace</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Pedido</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Produto</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">UF</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground text-right">Base</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground text-right">CBS</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground text-right">IBS</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction, index) => (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                    className="table-row-hover border-border/50"
                  >
                    <TableCell className="text-sm">
                      {new Date(transaction.date).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn('text-xs font-medium', marketplaceColors[transaction.marketplace])}
                      >
                        {getMarketplaceLabel(transaction.marketplace)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm font-mono text-muted-foreground">
                      {transaction.orderId}
                    </TableCell>
                    <TableCell className="text-sm max-w-[200px] truncate">
                      {transaction.productName}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {transaction.ufDestino}
                    </TableCell>
                    <TableCell className="text-sm text-right font-medium">
                      {formatCurrency(transaction.baseCalculo)}
                    </TableCell>
                    <TableCell className="text-sm text-right text-cbs font-medium">
                      {formatCurrency(transaction.cbsValue)}
                    </TableCell>
                    <TableCell className="text-sm text-right text-ibs font-medium">
                      {formatCurrency(transaction.ibsValue)}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn('text-xs font-medium', statusColors[transaction.status])}
                      >
                        {getStatusLabel(transaction.status)}
                      </Badge>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
