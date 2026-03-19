import { BookOpen, Users, Target, Clock, Trophy, PhoneCall } from 'lucide-react';

const features = [
  {
    name: 'Bilingual Study Material',
    description: 'Comprehensive notes and PDFs available in both pure Tamil and English mediums.',
    icon: BookOpen,
  },
  {
    name: 'Expert Faculty',
    description: 'Learn directly from recently cleared candidates and veteran government officers.',
    icon: Users,
  },
  {
    name: 'Daily Mock Tests',
    description: 'OMR-based offline tests and CBT online labs to conquer exam fear.',
    icon: Target,
  },
  {
    name: 'Flexible Batches',
    description: 'Morning, evening, and dedicated weekend batches for working professionals and college students.',
    icon: Clock,
  },
  {
    name: 'State-Level Ranking',
    description: 'Compare your scores with thousands of aspirants across Tamil Nadu to gauge your exact position.',
    icon: Trophy,
  },
  {
    name: '24/7 Mentorship',
    description: 'Dedicated WhatsApp doubt-clearing groups and one-on-one counseling until you get your posting.',
    icon: PhoneCall,
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">The Sri Kumaran Advantage</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Why We Are Tamil Nadu's Top Choice
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            We don't just teach the syllabus; we engineer a complete preparation ecosystem designed to get you selected.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors duration-300">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6">
                  <feature.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
                <p className="text-base text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}