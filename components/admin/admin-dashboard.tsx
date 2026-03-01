'use client';

import React, { useEffect, useState } from 'react';
import { ComplaintRecord } from '@/lib/kiosk-context';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState<ComplaintRecord[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('ns_complaints');
    if (stored) {
      setComplaints(JSON.parse(stored));
    }
  }, []);

  const statuses = {
    Submitted: complaints.filter(c => c.status === 'Submitted').length,
    'In Review': complaints.filter(c => c.status === 'In Review').length,
    'Assigned': complaints.filter(c => c.status === 'Assigned').length,
    'Resolved': complaints.filter(c => c.status === 'Resolved').length,
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPICard title="Total Tickets" value={complaints.length} color="bg-blue-600" />
        <KPICard title="Submitted" value={statuses.Submitted} color="bg-yellow-600" />
        <KPICard title="In Review" value={statuses['In Review']} color="bg-orange-600" />
        <KPICard title="Assigned" value={statuses.Assigned} color="bg-purple-600" />
      </div>

      {/* Status Breakdown */}
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Status Breakdown</h2>
          <div className="space-y-3">
            {Object.entries(statuses).map(([status, count]) => (
              <div key={status} className="flex justify-between items-center">
                <span className="text-gray-700">{status}</span>
                <span className="bg-gray-200 px-4 py-1 rounded-full font-bold">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-bold mb-4">Recent Complaints</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {complaints.slice(-5).reverse().map(complaint => (
              <div key={complaint.refId} className="text-sm border-l-4 border-blue-600 pl-3 py-2">
                <div className="font-semibold">{complaint.refId}</div>
                <div className="text-gray-600">{complaint.mobile} • {complaint.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 bg-white rounded-lg p-6 shadow-md">
        <h2 className="text-xl font-bold mb-4">Quick Links</h2>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            View All Tickets
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Export Data
          </button>
          <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}

interface KPICardProps {
  title: string;
  value: number;
  color: string;
}

function KPICard({ title, value, color }: KPICardProps) {
  return (
    <div className={`${color} text-white rounded-lg p-6 shadow-md`}>
      <h3 className="text-gray-100 text-sm font-semibold mb-2">{title}</h3>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}
