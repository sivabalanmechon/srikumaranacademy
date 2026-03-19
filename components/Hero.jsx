"use client";

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Award, Users, BookOpen } from 'lucide-react';

// Animation variants for staggered fading
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      </div>
      
      <div className="max-w-7xl ml-3 px-4 sm:px-6 lg:px-8">
        {/* Added pt-32 (mobile) and lg:pt-48 (desktop) to clear the fixed header */}
        <div className="relative z-10 pb-8 pr-5 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 pt-32 lg:pt-48 xl:pb-32">
          
          <motion.main 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="sm:text-center lg:text-left"
          >
            {/* Trust Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm mb-6 border border-blue-100 shadow-sm">
              <span className="flex h-2 w-2 relative mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Admissions Open for 2026 Batches
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:leading-tight">
              <span className="block xl:inline">Secure Your Dream</span>{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 xl:inline">
                Government Job
              </span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="mt-4 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 leading-relaxed">
             Tenkasi District's most trusted coaching institute for TNPSC, TET, SSC, and Uniformed Services. Located in Puliyangudi, we help aspirants from across the region clear their exams on the first attempt.
            </motion.p>
            
            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="mt-8 sm:flex sm:justify-center lg:justify-start gap-4">
              <a
                href="#enroll"
                className="w-full sm:w-auto flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-full text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                Book Free Counseling
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#courses"
                className="mt-3 sm:mt-0 w-full sm:w-auto flex items-center justify-center px-8 py-3.5 border-2 border-gray-200 text-base font-semibold rounded-full text-gray-700 bg-white hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                View Batches
              </a>
            </motion.div>

            {/* Quick Stats below buttons */}
            <motion.div variants={itemVariants} className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-100 pt-8 sm:max-w-xl sm:mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center text-gray-900 font-bold text-xl">
                  <Users className="w-5 h-5 text-blue-500 mr-2" />
                  5k+
                </div>
                <div className="text-sm text-gray-500 mt-1">Students</div>
              </div>
              <div className="flex flex-col items-center lg:items-start border-l border-gray-100 pl-4">
                <div className="flex items-center text-gray-900 font-bold text-xl">
                  <Award className="w-5 h-5 text-blue-500 mr-2" />
                  500+
                </div>
                <div className="text-sm text-gray-500 mt-1">Selections</div>
              </div>
              <div className="flex flex-col items-center lg:items-start border-l border-gray-100 pl-4">
                <div className="flex items-center text-gray-900 font-bold text-xl">
                  <BookOpen className="w-5 h-5 text-blue-500 mr-2" />
                  Tamil
                </div>
                <div className="text-sm text-gray-500 mt-1">& English</div>
              </div>
            </motion.div>

          </motion.main>
        </div>
      </div>
      
      {/* Right Side Image/Graphic for Desktop */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 hidden lg:block">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-full w-full bg-blue-50 relative flex items-center justify-center overflow-hidden"
        >
          {/* A modern abstract representation of learning/success. 
              You can replace this entire div with an actual <img /> of students later! */}
          <div className="relative w-[500px] h-[500px] bg-white rounded-full shadow-2xl flex items-center justify-center border-[8px] border-blue-100">
            <div className="text-center">
              <h2 className="text-4xl font-extrabold text-blue-900 mb-2">Sri Kumaran</h2>
              <p className="text-blue-600 font-semibold text-xl tracking-widest uppercase">Academy</p>
            </div>
            {/* Decorative orbit rings */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-200 border-dashed animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-8 rounded-full border border-blue-300 border-dotted animate-[spin_15s_linear_infinite_reverse]"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}