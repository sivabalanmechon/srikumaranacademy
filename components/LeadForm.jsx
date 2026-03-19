"use client";

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    exam: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Removed TypeScript annotation here
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Send the data to our new API route
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // If the API says success, show the checkmark screen
        setIsSubmitted(true);
        // Reset the form
        setFormData({ name: '', phone: '', exam: '', email: '' });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error submitting form.");
    }
  };

  // Removed TypeScript annotation here
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="enroll" className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Side: Benefits & Trust */}
          <div className="lg:w-5/12 bg-gray-50 p-10 lg:p-14 border-r border-gray-100 flex flex-col justify-center">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-6">
              Start Your Preparation Today
            </h3>
            <p className="text-gray-600 mb-8 text-lg">
              Leave your details below. Our career counselors will call you within 24 hours to discuss syllabus details, fee structures, and batch timings.
            </p>
            <ul className="space-y-4">
              {[
                "Free Previous Year Question (PYQ) PDF",
                "One-on-One Career Counseling Session",
                "20% Discount on First 50 Admissions"
              ].map((benefit, index) => (
                <li key={index} className="flex items-start text-gray-700 font-medium">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: The Actual Form */}
          <div className="lg:w-7/12 p-10 lg:p-14">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Request Received!</h3>
                <p className="text-gray-600">
                  Thank you, {formData.name}. Our team will contact you shortly at {formData.phone}.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-blue-600 font-semibold hover:underline"
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors text-gray-900 bg-white"
                      placeholder="e.g. Ramesh Kumar"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors text-gray-900 bg-white"
                      placeholder="10-digit number"
                    />
                  </div>
                </div>

                {/* Dropdown Field */}
                <div>
                  <label htmlFor="exam" className="block text-sm font-medium text-gray-700 mb-2">Target Exam *</label>
                  <select
                    id="exam"
                    name="exam"
                    required
                    value={formData.exam}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors text-gray-900 bg-white"
                  >
                    <option value="" disabled>Select your exam</option>
                    <option value="TNPSC">TNPSC (Group 1, 2, 4)</option>
                    <option value="TET_TRB">TET & UG TRB</option> {/* <-- ADDED THIS LINE */}
                    <option value="SSC">SSC (CGL, CHSL, MTS)</option>
                    <option value="Railways">Railways (RRB NTPC, Group D)</option>
                    <option value="Uniformed">Uniformed Services (SI, Police)</option>
                  </select>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address (Optional)</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors text-gray-900 bg-white"
                    placeholder="student@example.com"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Request Call Back & Get PDF
                  <Send className="ml-2 w-5 h-5" />
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  By submitting, you agree to Sri Kumaran Academy's Terms & Conditions.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}