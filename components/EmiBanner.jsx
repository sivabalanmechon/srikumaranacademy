"use client";

import { motion } from 'framer-motion';
import { CreditCard, Wallet, BadgePercent, CheckCircle2 } from 'lucide-react';

export default function EmiBanner() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10"
        >
          {/* Background Abstract Shapes */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

          {/* Left Side: Text Content */}
          <div className="lg:w-1/2 relative z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-bold uppercase tracking-wider mb-4">
              <BadgePercent className="w-4 h-4" />
              Financial Support
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
              Worry About Exams, <br className="hidden md:block" />
              <span className="text-blue-300">Not Your Fees.</span>
            </h2>
            <p className="text-blue-100/80 text-lg mb-6 leading-relaxed max-w-lg mx-auto lg:mx-0">
              We believe money should never stop true talent. Sri Kumaran Academy offers highly flexible, student-friendly payment plans.
            </p>
            
            <ul className="space-y-3 text-left max-w-md mx-auto lg:mx-0">
              <li className="flex items-center text-white">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                <span><strong className="text-blue-200">0% Interest</strong> on all academy installments</span>
              </li>
              <li className="flex items-center text-white">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                <span>Flexible <strong className="text-blue-200">2-Part & 3-Part</strong> payment splits</span>
              </li>
              <li className="flex items-center text-white">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                <span>No credit card or complex bank loans required</span>
              </li>
            </ul>
          </div>

          {/* Right Side: Visual/Cards */}
          <div className="lg:w-1/2 relative z-10 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl"
              >
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Wallet className="w-6 h-6 text-blue-300" />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">Easy Monthly EMI</h3>
                <p className="text-blue-100/70 text-sm">Pay a small admission fee upfront and split the rest over your course duration.</p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl"
              >
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                  <CreditCard className="w-6 h-6 text-blue-300" />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">Card & UPI Accepted</h3>
                <p className="text-blue-100/70 text-sm">We accept Google Pay, PhonePe, Debit Cards, and direct bank transfers.</p>
              </motion.div>
            </div>

            <div className="mt-6 text-center lg:text-right">
              <a 
                href="#enroll" 
                className="inline-block bg-white text-blue-900 font-bold px-8 py-3.5 rounded-full shadow-lg hover:bg-gray-50 hover:scale-105 transition-all duration-300"
              >
                Check Your EMI Eligibility
              </a>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}