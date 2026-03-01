'use client';

import React, { useEffect, useState } from 'react';
import { ComplaintRecord } from '@/lib/kiosk-context';
import { Search, ChevronDown } from 'lucide-react';

export default function AdminTickets() {
  const [complaints, setComplaints] = useState<ComplaintRecord[]>([]);
  const [filteredComplaints, setFilteredComplaints] = useState<ComplaintRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [selectedComplaint, setSelectedComplaint] = useState<ComplaintRecord | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('ns_complaints');
    if (stored) {
      const parsed = JSON.parse(stored);
      setComplaints(parsed);
    }
  }, []);

  useEffect(() => {
    let filtered = [...complaints];

    // Search by reference ID or phone
    if (searchTerm) {
      filtered = filtered.filter(
        c =>
          c.refId.includes(searchTerm) ||
          c.mobile.includes(searchTerm)
      );
    }

    // Filter by department
    if (selectedDept) {
      filtered = filtered.filter(c => c.department === selectedDept);
    }

    // Filter by status
    if (selectedStatus) {
      filtered = filtered.filter(c => c.status === selectedStatus);
    }

    // Sort
    filtered.sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime();
      const dateB = new Date(b.timestamp).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    setFilteredComplaints(filtered);
  }, [complaints, searchTerm, selectedDept, selectedStatus, sortOrder]);

  const handleStatusChange = (complaint: ComplaintRecord, newStatus: string) => {
    const updated = complaints.map(c =>
      c.refId === complaint.refId ? { ...c, status: newStatus as any } : c
    );
    setComplaints(updated);
    localStorage.setItem('ns_complaints', JSON.stringify(updated));
    setSelectedComplaint({ ...complaint, status: newStatus as any });
  };

  const departments = Array.from(new Set(complaints.map(c => c.department)));
  const statuses = ['Submitted', 'In Review', 'Assigned', 'Resolved'];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Tickets</h1>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg p-6 shadow-md mb-6">
        <div className="grid grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Ref ID or Phone"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Department Filter */}
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">All Statuses</option>
            {statuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Ticket List */}
        <div className="col-span-2">
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredComplaints.length === 0 ? (
              <div className="bg-white rounded-lg p-6 text-center text-gray-500">
                No tickets found
              </div>
            ) : (
              filteredComplaints.map(complaint => (
                <div
                  key={complaint.refId}
                  onClick={() => setSelectedComplaint(complaint)}
                  className={`bg-white rounded-lg p-4 cursor-pointer border-l-4 transition-all ${
                    selectedComplaint?.refId === complaint.refId
                      ? 'border-l-blue-600 shadow-lg'
                      : 'border-l-gray-300 hover:border-l-gray-400'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{complaint.refId}</h3>
                      <p className="text-sm text-gray-600">{complaint.department} • {complaint.category}</p>
                      <p className="text-sm text-gray-500">+91 {complaint.mobile}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      complaint.status === 'Submitted' ? 'bg-yellow-100 text-yellow-800' :
                      complaint.status === 'In Review' ? 'bg-orange-100 text-orange-800' :
                      complaint.status === 'Assigned' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Detail View */}
        <div>
          {selectedComplaint ? (
            <div className="bg-white rounded-lg p-6 shadow-md sticky top-8">
              <h2 className="text-xl font-bold mb-4">Ticket Details</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-gray-600">Reference ID</span>
                  <p className="font-bold text-lg">{selectedComplaint.refId}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Department</span>
                  <p className="font-bold">{selectedComplaint.department}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Category</span>
                  <p className="font-bold">{selectedComplaint.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Subcategory</span>
                  <p className="font-bold">{selectedComplaint.subcategory}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Mobile</span>
                  <p className="font-bold">+91 {selectedComplaint.mobile}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Submitted</span>
                  <p className="font-bold">{new Date(selectedComplaint.timestamp).toLocaleDateString()}</p>
                </div>

                {/* Status Change */}
                <div className="pt-4 border-t">
                  <label className="text-sm text-gray-600">Change Status</label>
                  <select
                    value={selectedComplaint.status}
                    onChange={(e) => handleStatusChange(selectedComplaint, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mt-2"
                  >
                    {statuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  <button className="w-full mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-6 text-center text-gray-500">
              Select a ticket to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
