import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { day: 'Lorem ipsum', value: 300 },
  { day: 'Lorem ipsum', value: 450 },
  { day: 'Lorem ipsum', value: 350 },
  { day: 'Lorem ipsum', value: 400 },
  { day: 'Lorem ipsum', value: 380 },
  { day: 'Lorem ipsum', value: 520 },
  { day: 'Lorem ipsum', value: 480 },
];

/**
 * CompletedServiceChart Component
 * Bar chart showing completed services
 * Follows WDI Coding Standards
 */
export const CompletedServiceChart: React.FC = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[16px] font-semibold text-gray-900">Completed Service</h3>
        <div className="flex items-center gap-2 text-[12px]">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Weekly</span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-600">Monthly</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              fontSize: '12px',
            }}
            cursor={{ fill: 'rgba(53, 137, 139, 0.1)' }}
          />
          <Bar
            dataKey="value"
            fill="#35898B"
            radius={[8, 8, 0, 0]}
            maxBarSize={50}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

