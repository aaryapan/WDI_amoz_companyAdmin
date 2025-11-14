import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface ServicePieChartProps {
  title: string;
  data?: Array<{ name: string; value: number; color: string }>;
}

const DEFAULT_DATA = [
  { name: 'Cleaning', value: 40, color: '#35898B' },
  { name: 'Electrical', value: 25, color: '#10B981' },
  { name: 'Rent A Vehicle', value: 20, color: '#F59E0B' },
  { name: 'Turf Booking', value: 10, color: '#8B5CF6' },
  { name: 'Personal Driving Instructor', value: 5, color: '#EC5252' },
];

/**
 * ServicePieChart Component
 * Displays service type distribution as a donut chart
 * Follows WDI Coding Standards
 */
export const ServicePieChart: React.FC<ServicePieChartProps> = ({
  title,
  data = DEFAULT_DATA,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <h3 className="text-[16px] font-semibold text-gray-900 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-gray-600">{item.name}</span>
            </div>
            <span className="font-medium text-gray-900">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

