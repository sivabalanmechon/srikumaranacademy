import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <h2 className="text-xl font-bold text-gray-900 mt-8">1. Information We Collect</h2>
            <p>At Sri Kumaran Academy, we collect personal information when you fill out forms on our website (including Meta Lead Ads). This includes your Name, WhatsApp Number, Email Address, and Target Examination.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">2. How We Use Your Information</h2>
            <p>We use the collected information strictly for educational and administrative purposes, including:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Contacting you regarding course details, fee structures, and batch timings.</li>
              <li>Sending free study materials, PYQs, and syllabus PDFs via WhatsApp or Email.</li>
              <li>Notifying you about upcoming government exam notifications and academy updates.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mt-8">3. Data Protection & Sharing</h2>
            <p>We do not sell, rent, or trade your personal information to third parties. Your data is stored securely in our private database and is only accessible by authorized academy staff for counseling purposes.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">4. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at:</p>
            <p className="font-medium text-gray-900">Email: admission@srikumaranacademy.in<br/>Phone: +91 7708528333</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}