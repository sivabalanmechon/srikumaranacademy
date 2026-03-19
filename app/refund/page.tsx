import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Cancellation & Refund Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>At Sri Kumaran Academy, we strive to provide the highest quality coaching. Please read our refund policy carefully before taking admission.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">1. Admission Cancellation</h2>
            <p>If a student wishes to cancel their admission before the commencement of their designated batch, a refund will be issued after deducting a standard administrative fee of ₹1,000.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">2. Post-Commencement Refunds</h2>
            <p>Once a batch has officially commenced, we offer a strict <strong>3-Day Refund Window</strong>. If you are unsatisfied with the classes within the first 3 days, you may request a refund (administrative and study material costs will be deducted). <strong>No refund requests will be entertained after 3 days of batch commencement under any circumstances.</strong></p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">3. Online Courses & Study Materials</h2>
            <p>Fees paid for purely online courses, recorded video packages, or printed study materials (books/PDFs) are <strong>100% non-refundable</strong> once the access has been granted or the materials have been dispatched.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">4. Process for Refund</h2>
            <p>All refund requests must be submitted in writing to <strong>admission@srikumaranacademy.in</strong> along with the original fee receipt. Approved refunds will be processed to the original payment method within 7-10 working days.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}