import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Karthik R.",
    exam: "Sub-Inspector (TNUSRB)",
    quote: "The mock tests at Sri Kumaran Academy were tougher than the actual exam. By the time I sat for my SI paper, I felt completely prepared. The physical training guidance was an added bonus!",
    year: "2025"
  },
  {
    id: 2,
    name: "Anitha S.",
    exam: "Revenue Inspector (TNPSC Group 2)",
    quote: "As a working professional, the weekend batches and bilingual study materials in Tamil and English were a lifesaver. The faculty's shortcuts for mental ability saved me crucial time.",
    year: "2024"
  },
  {
    id: 3,
    name: "Vignesh M.",
    exam: "SSC CGL",
    quote: "I struggled with pure math, but the one-on-one doubt-clearing sessions changed everything. The academy doesn't just teach; they genuinely care about your placement.",
    year: "2025"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Don't Just Take Our Word For It
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Hear from our students who are now serving in the government sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-50 rounded-2xl p-8 relative">
              <Quote className="absolute top-6 right-6 text-gray-200 w-12 h-12" />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 relative z-10">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-blue-600 font-medium">{testimonial.exam}</p>
                <p className="text-xs text-gray-500 mt-1">Batch of {testimonial.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}