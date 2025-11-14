import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'Jan 1', activeUsers: 20, newUsers: 15 },
  { month: 'Jan 5', activeUsers: 35, newUsers: 25 },
  { month: 'Jan 10', activeUsers: 25, newUsers: 20 },
  { month: 'Jan 15', activeUsers: 45, newUsers: 35 },
  { month: 'Jan 20', activeUsers: 38, newUsers: 28 },
  { month: 'Jan 25', activeUsers: 52, newUsers: 42 },
  { month: 'Jan 31', activeUsers: 48, newUsers: 38 },
];

/**
 * UserEngagementChart Component
 * Line chart showing active and new users over time
 * Follows WDI Coding Standards
 */
export const UserEngagementChart: React.FC = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[16px] font-semibold text-gray-900">User Engagement</h3>
        <div className="flex items-center gap-4 text-[12px]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-gray-600">Active Users</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600">New Users</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#6B7280' }}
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
          />
          <Line
            type="monotone"
            dataKey="activeUsers"
            stroke="#35898B"
            strokeWidth={2}
            dot={{ fill: '#35898B', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="newUsers"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ fill: '#10B981', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

