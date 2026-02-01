import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'cbs' | 'ibs' | 'success' | 'warning';
  delay?: number;
}

const variantStyles = {
  default: 'border-border hover:border-primary/30',
  cbs: 'border-cbs/30 hover:border-cbs/50 bg-gradient-to-br from-cbs/5 to-transparent',
  ibs: 'border-ibs/30 hover:border-ibs/50 bg-gradient-to-br from-ibs/5 to-transparent',
  success: 'border-success/30 hover:border-success/50 bg-gradient-to-br from-success/5 to-transparent',
  warning: 'border-warning/30 hover:border-warning/50 bg-gradient-to-br from-warning/5 to-transparent',
};

const iconStyles = {
  default: 'bg-primary/10 text-primary',
  cbs: 'bg-cbs/10 text-cbs',
  ibs: 'bg-ibs/10 text-ibs',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
};

export function KPICard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  variant = 'default',
  delay = 0 
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md',
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: delay + 0.2 }}
            className="text-2xl font-bold tracking-tight"
          >
            {value}
          </motion.p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + 0.4 }}
              className={cn(
                'inline-flex items-center gap-1 text-xs font-medium',
                trend.isPositive ? 'text-success' : 'text-destructive'
              )}
            >
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-muted-foreground">vs. mês anterior</span>
            </motion.div>
          )}
        </div>
        <div className={cn('rounded-lg p-3', iconStyles[variant])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-2xl" />
    </motion.div>
  );
}
