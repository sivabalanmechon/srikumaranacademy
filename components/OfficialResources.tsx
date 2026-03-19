"use client";

import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck } from 'lucide-react';

const officialLinks = [
  {
    name: "TNPSC Official Portal",
    description: "Check Group 1, 2, 4 notifications & results.",
    url: "https://www.tnpsc.gov.in/",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-100",
  },
  {
    name: "TNUSRB Police Board",
    description: "SI and Constable official updates.",
    url: "https://tnusrb.tn.gov.in/",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-100",
  },
  {
    name: "Staff Selection Commission",
    description: "Central government exam calendars.",
    url: "https://ssc.gov.in/",
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-100",
  }
];

export default function OfficialResources() {
  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="p-2 bg-gray-50 rounded-lg border border-gray-200">
              <ShieldCheck className="w-6 h-6 text-gray-700" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Official Government Portals</h2>
              <p className="text-sm text-gray-500">Stay updated with direct links to official recruitment boards.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {officialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer" // Crucial for security, but allows Google to follow the link!
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`flex items-start p-5 rounded-2xl border ${link.borderColor} ${link.bgColor} hover:shadow-md transition-all group`}
            >
              <div className="flex-1">
                <h3 className={`font-bold text-base mb-1 group-hover:underline ${link.color}`}>
                  {link.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {link.description}
                </p>
              </div>
              <ExternalLink className={`w-5 h-5 ml-3 opacity-50 group-hover:opacity-100 transition-opacity ${link.color}`} />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}