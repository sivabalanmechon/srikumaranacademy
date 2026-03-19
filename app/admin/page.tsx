import { connectMongoDB } from '../../lib/mongodb';
import Lead from '../../models/Lead';
import StatusDropdown from '../../components/StatusDropdown'; // <-- Add this line!
import ExportButton from '../../components/ExportButton'; // <-- Add this line!

// This tells Next.js not to cache this page, ensuring you always see fresh leads
export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  // 1. Connect to the database
  await connectMongoDB();
  
  // 2. Fetch all leads and sort by newest first
      const rawLeads = await Lead.find().sort({ createdAt: -1 });
  
// Convert MongoDB documents to plain JavaScript objects so the ExportButton can read them safely
      const serializedLeads = rawLeads.map(lead => ({
        _id: lead._id.toString(),
        name: lead.name,
        phone: lead.phone,
        exam: lead.exam,
        status: lead.status,
        createdAt: lead.createdAt.toISOString(),
      }));

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
         <div>
          <h1 className="text-3xl font-bold text-gray-900">Sri Kumaran Academy</h1>
          <p className="text-gray-600 mt-1">Lead Management Dashboard</p>
         </div>
        <div className="flex items-center gap-4">      
          <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold shadow-sm text-sm">
               Total Leads: {serializedLeads.length}
          </div>
    {/* Pass the safe, serialized data to the export button */}
    <ExportButton leads={serializedLeads} /> 
        </div>
      </div>
      
        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200 text-gray-700">
                  <th className="p-4 font-semibold text-sm uppercase tracking-wider">Date</th>
                  <th className="p-4 font-semibold text-sm uppercase tracking-wider">Student Name</th>
                  <th className="p-4 font-semibold text-sm uppercase tracking-wider">WhatsApp Number</th>
                  <th className="p-4 font-semibold text-sm uppercase tracking-wider">Target Exam</th>
                  <th className="p-4 font-semibold text-sm uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {serializedLeads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No leads yet. Waiting for Meta Ads traffic...
                    </td>
                  </tr>
                ) : (
                  serializedLeads.map((lead) => (
                    <tr key={lead._id.toString()} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-sm text-gray-600">
                        {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </td>
                      <td className="p-4 font-medium text-gray-900">{lead.name}</td>
                      <td className="p-4 text-gray-600">
                        <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">
                          {lead.phone}
                        </a>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {lead.exam}
                        </span>
                      </td>
                      <td className="p-4">
                        <StatusDropdown 
                           leadId={lead._id.toString()} 
                           currentStatus={lead.status} 
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}