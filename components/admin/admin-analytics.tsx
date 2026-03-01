'use client';

import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AdminAnalytics() {
  const complaintsByDept = [
    { name: 'Electricity', value: 45 },
    { name: 'Water', value: 32 },
    { name: 'Gas', value: 18 },
    { name: 'Waste Mgmt', value: 15 },
  ];

  const resolutionTrend = [
    { month: 'Jan', submitted: 40, resolved: 24 },
    { month: 'Feb', submitted: 35, resolved: 28 },
    { month: 'Mar', submitted: 50, resolved: 35 },
    { month: 'Apr', submitted: 45, resolved: 42 },
    { month: 'May', submitted: 55, resolved: 50 },
    { month: 'Jun', submitted: 60, resolved: 58 },
  ];

  const COLORS = ['#0087BE', '#00A6D6', '#FFB81C', '#E8241E'];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Analytics</h1>

      {/* KPI Section */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPIBox label="Avg Resolution Time" value="4.2 days" trend="+0.5" />
        <KPIBox label="Satisfaction Rate" value="92%" trend="+2%" />
        <KPIBox label="Active Tickets" value="48" trend="-5" />
        <KPIBox label="Completion Rate" value="88%" trend="+1%" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Complaints by Department */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Complaints by Department</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={complaintsByDept}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {complaintsByDept.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Resolution Trend */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Resolution Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={resolutionTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="submitted" fill="#0087BE" name="Submitted" />
              <Bar dataKey="resolved" fill="#FFB81C" name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <h2 className="text-xl font-bold mb-4">Export Data</h2>
        <div className="flex gap-4">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            📊 Export as PDF
          </button>
          <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            📈 Export as Excel
          </button>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            📋 Export as CSV
          </button>
        </div>
      </div>
    </div>
  );
}

interface KPIBoxProps {
  label: string;
  value: string;
  trend: string;
}

function KPIBox({ label, value, trend }: KPIBoxProps) {
  const isPositive = trend.startsWith('+');
  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <p className="text-gray-600 text-sm font-semibold mb-2">{label}</p>
      <p className="text-3xl font-bold mb-2">{value}</p>
      <p className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {trend}
      </p>
    </div>
  );
}
