import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
         {/* Brand & Description */}
          <div className="space-y-4">
            <span className="text-2xl font-extrabold text-white tracking-tight">
              Sri Kumaran Academy
            </span>
            <p className="text-sm ml-1 mt-1 text-gray-400 leading-relaxed">
               Tenkasi District's premier coaching institute for government competitive exams. We turn your dedication into government designations.
            </p>
            <p className="text-xs text-gray-500 font-medium">
              Proudly serving Puliyangudi, Tenkasi, Kadayanallur, Sankarankovil, and surrounding areas.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#courses" className="hover:text-white transition-colors">TNPSC Batches</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">SSC & Railways</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Police / SI Training</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a></li>
            </ul>
          </div>

          {/* Contact Info (Crucial for Meta Ads) */}
          <div>
            
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-blue-500 flex-shrink-0" />
                <span>Top of, SBI Bank, Janatha Complex, Madurai - Tenkasi Main Rd, Puliyangudi, <br />Tamil nadu - 627855</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-500 flex-shrink-0" />
                <span>+91 7708528333</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-500 flex-shrink-0" />
                <span>admission@srikumaranacademy.in</span>
              </li>
            </ul>
          </div>

          {/* Legal Links (Crucial for Meta Ads) */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="/refund" className="hover:text-white transition-colors">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-center text-gray-500">
          <p>© {new Date().getFullYear()} Sri Kumaran Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}