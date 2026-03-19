import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/', // Keeps your lead dashboard hidden from Google!
    },
    sitemap: 'https://srikumaranacademy.in/sitemap.xml',
  }
}