"use client";

import { motion } from 'framer-motion';
import { BookOpen, ShieldCheck, Briefcase, Train, ArrowRight, Sparkles, GraduationCap } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: "TNPSC (Group 1, 2, 2A, 4 & VAO)",
    description: "Bilingual study materials in Tamil & English with state-level mock test rankings.",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
    iconColor: "text-blue-600", // <-- ADD THIS
    shadow: "hover:shadow-blue-500/25",
    badge: "Most Popular",
  },
  {
    id: 2,
    title: "TET & UG TRB",
    description: "Expert coaching for Teacher Eligibility Test and UG TRB exams with specialized pedagogy and subject-wise materials.",
    icon: GraduationCap,
    color: "from-pink-500 to-pink-600",
    bgLight: "bg-pink-50",
    iconColor: "text-pink-600", // <-- ADD THIS
    shadow: "hover:shadow-pink-500/25",
  },
  {
    id: 3,
    title: "TNUSRB SI & Constable",
    description: "Complete written exam mastery combined with expert Physical Endurance Test (PET) guidance.",
    icon: ShieldCheck,
    color: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
    iconColor: "text-emerald-600", // <-- ADD THIS
    shadow: "hover:shadow-emerald-500/25",
  },
  {
    id: 4,
    title: "Staff Selection Commission",
    description: "Advanced quantitative aptitude shortcuts covering CGL, CHSL, and MTS exams.",
    icon: Briefcase,
    color: "from-purple-500 to-purple-600",
    bgLight: "bg-purple-50",
    iconColor: "text-purple-600", // <-- ADD THIS
    shadow: "hover:shadow-purple-500/25",
  },
  {
    id: 5,
    title: "Railway Recruitment Board",
    description: "NTPC, Group D, and ALP preparation with dedicated Computer-Based Test (CBT) practice labs.",
    icon: Train,
    color: "from-orange-500 to-orange-600",
    bgLight: "bg-orange-50",
    iconColor: "text-orange-600", // <-- ADD THIS
    shadow: "hover:shadow-orange-500/25",
  }
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 } 
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

export default function CourseGrid() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 text-blue-600 font-semibold text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            Our Flagship Programs
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight">
            Target Your Dream <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Government Job</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Specialized, intensive coaching batches designed to beat the competition and secure your placement.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" /* <-- Changed to lg:grid-cols-3 here */
        >
          {courses.map((course) => (
            <motion.div 
              key={course.id} 
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={`bg-white rounded-3xl p-8 shadow-sm ${course.shadow} hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full relative group overflow-hidden`}
            >
              <div className={`absolute -right-12 -top-12 w-32 h-32 bg-gradient-to-br ${course.color} rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`}></div>

              {course.badge && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
                  {course.badge}
                </div>
              )}

              <div className={`w-16 h-16 rounded-2xl ${course.bgLight} flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                <course.icon className={`w-8 h-8 ${course.iconColor}`} strokeWidth={2.5} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10 group-hover:text-blue-600 transition-colors">
                {course.title}
              </h3>
              
              <p className="text-gray-600 mb-8 flex-grow relative z-10 leading-relaxed">
                {course.description}
              </p>

              <div className="mt-auto relative z-10">
                <a href="#enroll" className="inline-flex items-center text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  Explore Batches 
                  <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />
                </a>
                <div className="h-0.5 w-0 bg-blue-600 mt-1 transition-all duration-300 group-hover:w-full"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}