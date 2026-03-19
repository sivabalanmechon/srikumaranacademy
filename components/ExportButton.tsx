"use client";

import { Download } from 'lucide-react';

export default function ExportButton({ leads }: { leads: any[] }) {
  const handleExport = () => {
    if (!leads || leads.length === 0) {
      alert("No leads to export!");
      return;
    }

    // 1. Define the Excel/CSV Headers
    const headers = ["Date", "Student Name", "WhatsApp Number", "Target Exam", "Status"];

    // 2. Format the data rows
    const csvRows = leads.map(lead => {
      const date = new Date(lead.createdAt).toLocaleDateString('en-IN');
      // We wrap the text in quotes just in case a student typed a comma in their name
      return `"${date}","${lead.name}","${lead.phone}","${lead.exam}","${lead.status || 'New'}"`;
    });

    // 3. Combine headers and rows into a single CSV string
    const csvContent = [headers.join(","), ...csvRows].join("\n");

    // 4. Create a downloadable file (Blob) and trigger the download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `sri_kumaran_leads_${new Date().toLocaleDateString('en-IN').replace(/\//g, '-')}.csv`);
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold shadow-sm transition-colors text-sm"
    >
      <Download className="w-4 h-4" />
      Export to CSV
    </button>
  );
}