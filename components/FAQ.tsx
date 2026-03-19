"use client";
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Which is the best coaching center for TNPSC in Tenkasi District?",
    answer: "Sri Kumaran Academy in Puliyangudi is widely recognized as the top coaching center in the Tenkasi district for TNPSC exams. We offer bilingual study materials, state-level mock tests, and expert faculty to ensure first-attempt clearing."
  },
  {
    question: "Does Sri Kumaran Academy offer 0% Interest EMI for course fees?",
    answer: "Yes, Sri Kumaran Academy offers a 0% interest EMI payment plan for all long-term TNPSC, SSC, and TET batches. Students can pay a small upfront admission fee and split the remaining balance into 2 or 3 flexible monthly installments. No bank loan or credit card is required. We accept UPI (Google Pay, PhonePe), Debit/Credit Cards, and direct bank transfers."
  },
  {
    question: "Do you offer both online and offline classes for government exams?",
    answer: "Yes, Sri Kumaran Academy focuses primarily on high-impact offline classes at our main campus in Puliyangudi to ensure strict discipline and daily physical mock tests. However, all enrolled students get full access to our online portal for recorded backup video classes."
  },
  {
    question: "Is physical training provided for TNUSRB Police and SI exams?",
    answer: "Absolutely. Sri Kumaran Academy's Uniformed Services batches include dedicated ground training sessions for the Physical Endurance Test (PET), guided directly by ex-police personnel."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-20 bg-gray-50 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Everything you need to know about our coaching programs and fee structure.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}