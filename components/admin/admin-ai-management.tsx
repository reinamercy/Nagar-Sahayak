'use client';

import React from 'react';

export default function AdminAIManagement() {
  const severityLevels = [
    {
      level: 'S1',
      name: 'Critical',
      description: 'Immediate response required. System-wide outages or safety hazards affecting multiple users.',
      color: 'bg-red-600',
      examples: ['Gas leak emergency', 'Widespread power outage', 'Water contamination'],
    },
    {
      level: 'S2',
      name: 'High',
      description: 'Urgent attention needed. Major service disruption affecting significant user base.',
      color: 'bg-orange-600',
      examples: ['Large area without power', 'Major water supply issue', 'Multiple gas complaints'],
    },
    {
      level: 'S3',
      name: 'Medium',
      description: 'Standard handling. Normal issues that need resolution within standard timeframe.',
      color: 'bg-yellow-600',
      examples: ['Billing disputes', 'Meter reading errors', 'Single connection issues'],
    },
    {
      level: 'S4',
      name: 'Low',
      description: 'Routine handling. Minor issues or informational requests with flexible timelines.',
      color: 'bg-green-600',
      examples: ['Account inquiries', 'Non-urgent service requests', 'General complaints'],
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">AI Management - Severity Levels</h1>

      <div className="space-y-6">
        {severityLevels.map((item) => (
          <div key={item.level} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className={`${item.color} text-white p-6`}>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-4xl font-bold">{item.level}</span>
                <div>
                  <h2 className="text-2xl font-bold">{item.name}</h2>
                  <p className="text-white text-sm opacity-90">{item.description}</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-semibold mb-3 text-gray-800">Examples:</h3>
              <ul className="grid grid-cols-3 gap-4">
                {item.examples.map((example, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-2xl mt-1">•</span>
                    <span className="text-gray-700">{example}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* AI Configuration */}
      <div className="mt-8 bg-white rounded-lg p-6 shadow-md">
        <h2 className="text-xl font-bold mb-6">AI Configuration</h2>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-semibold mb-2">Auto-Classification Model</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Advanced NLP v2.3</option>
              <option>Advanced NLP v2.2</option>
              <option>Basic Classification v1.0</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Confidence Threshold</label>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="75"
              className="w-full"
            />
            <div className="text-sm text-gray-600 mt-2">75%</div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Response Priority</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>By Severity Level</option>
              <option>By Department Load</option>
              <option>By Customer History</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Learning Rate</label>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="60"
              className="w-full"
            />
            <div className="text-sm text-gray-600 mt-2">60%</div>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Save Settings
          </button>
          <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
            Reset to Defaults
          </button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="mt-8 bg-white rounded-lg p-6 shadow-md">
        <h2 className="text-xl font-bold mb-4">AI Performance Metrics</h2>
        <div className="grid grid-cols-4 gap-4">
          <MetricCard label="Classification Accuracy" value="94.2%" />
          <MetricCard label="Average Response Time" value="0.34s" />
          <MetricCard label="False Positives" value="2.1%" />
          <MetricCard label="Model Iterations" value="1,247" />
        </div>
      </div>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
}

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
      <p className="text-sm text-gray-700 font-semibold mb-2">{label}</p>
      <p className="text-2xl font-bold text-blue-600">{value}</p>
    </div>
  );
}
