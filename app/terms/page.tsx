import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Terms & Conditions</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <h2 className="text-xl font-bold text-gray-900 mt-8">1. Acceptance of Terms</h2>
            <p>By accessing the website of Sri Kumaran Academy or enrolling in any of our courses, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">2. Intellectual Property Rights</h2>
            <p>All study materials, handouts, PDFs, mock test papers, and video lectures provided by Sri Kumaran Academy are the exclusive intellectual property of the academy. <strong>Copying, distributing, selling, or uploading our materials to Telegram/WhatsApp groups or any public forum is strictly prohibited</strong> and will result in immediate termination of admission without refund and potential legal action.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">3. Code of Conduct</h2>
            <p>Students are expected to maintain discipline on the academy premises and in online forums. Any misbehavior with faculty, staff, or fellow aspirants will lead to immediate expulsion.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">4. Modifications to Curriculum</h2>
            <p>Sri Kumaran Academy reserves the right to modify the course curriculum, batch timings, and faculty assignments as per the latest requirements of the recruiting bodies (TNPSC, SSC, TRB, etc.) without prior notice to ensure the best outcomes for students.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">5. Disclaimer of Guarantee</h2>
            <p>While we provide top-tier coaching and mentorship, clearing a government examination depends entirely on the student's hard work, dedication, and performance on the day of the exam. The academy does not guarantee a job placement or selection.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}