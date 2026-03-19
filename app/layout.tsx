import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import WhatsAppButton from '../components/WhatsAppButton'; 

const inter = Inter({ subsets: ['latin'] });

// 1. Broadened Regional SEO Metadata
export const metadata: Metadata = {
  title: 'Sri Kumaran Academy | Best TNPSC & Police Coaching in Tenkasi District',
  description: 'Top-rated government exam coaching center in Puliyangudi, serving the entire Tenkasi district. Expert training for TNPSC, Police (SI), TET, SSC, and Railway exams.',
  keywords: 'TNPSC coaching in Tenkasi, Police exam coaching Tenkasi district, Best academy in Puliyangudi, TET TRB classes Tenkasi, Sankarankovil, Kadayanallur coaching center, Sri Kumaran Academy, Railway exam coaching Tenkasi, SSC coaching in Tenkasi district, Government job coaching Tamil Nadu, SI coaching in Tenkasi, TET coaching in Tenkasi district',
  openGraph: {
    title: 'Sri Kumaran Academy | Tenkasi District',
    description: 'Target your dream government job with Tenkasi district\'s top educators.',
    url: 'https://srikumaranacademy.in',
    siteName: 'Sri Kumaran Academy',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  // 2. Google Local Business Schema (Now includes Service Area!)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Sri Kumaran Academy",
    "description": "Top-rated government exam coaching center serving Tenkasi district.",
    "url": "https://srikumaranacademy.in",
    "telephone": "+917708528333",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Puliyangudi",
      "addressRegion": "Tamil Nadu",
      "postalCode": "627855",
      "addressCountry": "IN"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Tenkasi"
      },
      {
        "@type": "City",
        "name": "Puliyangudi"
      },
      {
        "@type": "City",
        "name": "Sankarankovil"
      },
      {
        "@type": "City",
        "name": "Kadayanallur"
      }
     ,{
        "@type": "City",
        "name": "Sivagiri"
      },
      {
        "@type": "City",
        "name": "Shenkottai"
      },
       {
        "@type": "City",
        "name": "Alangulam"
      },
       {
        "@type": "City",
        "name": "Vasudevanallur"
      },
      {
        "@type": "City",
        "name": "Surandai"
      },
       {
        "@type": "City",
        "name": "Pavoorchatram"
      }
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <WhatsAppButton /> {/* <-- Add the button here */}
      </body>
    </html>
  );
}