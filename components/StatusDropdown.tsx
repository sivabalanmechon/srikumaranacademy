"use client";

import { useState } from 'react';

export default function StatusDropdown({ leadId, currentStatus }: { leadId: string, currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus || 'New');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setIsUpdating(true);

    try {
      // Send the update to our new API route
      await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      console.error("Failed to update status");
      alert("Failed to update status. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  // Dynamic colors based on the status!
  const getStatusColor = (current: string) => {
    switch(current) {
      case 'New': return 'bg-yellow-100 text-yellow-800';
      case 'Contacted': return 'bg-blue-100 text-blue-800';
      case 'Demo Scheduled': return 'bg-purple-100 text-purple-800';
      case 'Admitted': return 'bg-emerald-100 text-emerald-800';
      case 'Not Interested': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <select
      value={status}
      onChange={handleStatusChange}
      disabled={isUpdating}
      className={`text-xs font-bold rounded-full px-3 py-1 border-0 cursor-pointer focus:ring-2 focus:ring-blue-500 transition-colors shadow-sm appearance-none text-center ${getStatusColor(status)} ${isUpdating ? 'opacity-50' : ''}`}
    >
      <option value="New">New</option>
      <option value="Contacted">Contacted</option>
      <option value="Demo Scheduled">Demo Scheduled</option>
      <option value="Admitted">Admitted</option>
      <option value="Not Interested">Not Interested</option>
    </select>
  );
}