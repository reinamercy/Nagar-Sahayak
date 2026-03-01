'use client';

import React, { useState, useEffect } from 'react';
import { LogOut, BarChart3, Ticket, Map, PieChart, Zap } from 'lucide-react';
import AdminDashboard from '@/components/admin/admin-dashboard';
import AdminTickets from '@/components/admin/admin-tickets';
import AdminMapView from '@/components/admin/admin-map-view';
import AdminAnalytics from '@/components/admin/admin-analytics';
import AdminAIManagement from '@/components/admin/admin-ai-management';

export default function AdminPage() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'tickets' | 'map' | 'analytics' | 'ai'>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h1 className="text-2xl font-bold mb-4">Logged Out</h1>
          <button
            onClick={() => setIsLoggedIn(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Log In Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-32 bg-white border-r border-gray-200 flex flex-col items-center py-8">
        {/* Navigation Items */}
        <nav className="flex-1 flex flex-col items-center gap-8 w-full px-4">
          <SidebarItem
            icon={<BarChart3 size={24} />}
            label="Dashboard"
            isActive={currentPage === 'dashboard'}
            onClick={() => setCurrentPage('dashboard')}
          />
          <SidebarItem
            icon={<Ticket size={24} />}
            label="Tickets"
            isActive={currentPage === 'tickets'}
            onClick={() => setCurrentPage('tickets')}
          />
          <SidebarItem
            icon={<Map size={24} />}
            label="Map View"
            isActive={currentPage === 'map'}
            onClick={() => setCurrentPage('map')}
          />
          <SidebarItem
            icon={<PieChart size={24} />}
            label="Analytics"
            isActive={currentPage === 'analytics'}
            onClick={() => setCurrentPage('analytics')}
          />
          <SidebarItem
            icon={<Zap size={24} />}
            label="AI Management"
            isActive={currentPage === 'ai'}
            onClick={() => setCurrentPage('ai')}
          />
        </nav>

        {/* Logout Button */}
        <div className="border-t border-gray-200 w-full pt-8 px-4">
          <button
            onClick={handleLogout}
            className="flex flex-col items-center gap-2 w-full p-3 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={24} />
            <span className="text-xs font-semibold text-center">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <AdminDashboard />}
        {currentPage === 'tickets' && <AdminTickets />}
        {currentPage === 'map' && <AdminMapView />}
        {currentPage === 'analytics' && <AdminAnalytics />}
        {currentPage === 'ai' && <AdminAIManagement />}
      </main>
    </div>
  );
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function SidebarItem({ icon, label, isActive, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 w-full p-3 rounded-lg transition-colors text-center ${
        isActive 
          ? 'bg-blue-100 text-blue-600' 
          : 'text-gray-600 hover:bg-gray-100'
      }`}
      title={label}
    >
      <div className={isActive ? 'text-blue-600' : 'text-gray-600'}>
        {icon}
      </div>
      <span className="text-xs font-semibold">{label}</span>
    </button>
  );
}
