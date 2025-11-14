import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon: React.ReactNode;
  iconBgColor?: string;
}

/**
 * StatCard Component
 * Displays a statistic with icon, value, and trend
 * Follows WDI Coding Standards
 */
export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  trend,
  icon,
  iconBgColor = 'bg-blue-100',
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col gap-4">
      {/* Header with icon */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h3 className="text-[14px] font-normal text-gray-600">{title}</h3>
          <p className="text-[24px] font-semibold text-gray-900">{value}</p>
        </div>
        <div className={`w-[38px] h-[38px] rounded-lg ${iconBgColor} flex items-center justify-center`}>
          {icon}
        </div>
      </div>

      {/* Trend */}
      {trend && (
        <div className="flex items-center gap-2">
          {trend.isPositive ? (
            <TrendingUp className="w-4 h-4 text-green-500" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500" />
          )}
          <span className={`text-[14px] font-normal ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {trend.value}
          </span>
          <span className="text-[14px] font-normal text-gray-500">vs last week</span>
        </div>
      )}
    </div>
  );
};

