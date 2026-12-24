import '@fontsource-variable/rubik';
import '@fontsource-variable/nunito-sans';
import '@fontsource-variable/jetbrains-mono';
import './styles/index.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { site } from '../lib/site';

// Tells search engines who we are and where.
const about = {
  '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: site.name, url: 'https://wonder-to-build-site.vercel.app',
  logo: 'https://wonder-to-build-site.vercel.app/brand/app-icon-navy.png',
  description: 'Hands-on electronics and code for students aged 13 to 17 in Duhok, Kurdistan Region of Iraq.',
  founder: { '@type': 'Person', name: 'Ibrahim Hama Ahmed' },
  address: { '@type': 'PostalAddress', name: 'Impact Hub Duhok', addressLocality: 'Duhok', addressRegion: 'Kurdistan Region', addressCountry: 'IQ' },
};

export const metadata = {
  metadataBase: new URL('https://wonder-to-build-site.vercel.app'),
  title: { default: 'Wonder to Build: hands-on electronics and code at Impact Hub Duhok', template: '%s | Wonder to Build' },
  description: 'A hands-on course at Impact Hub Duhok where students aged 13 to 17 learn circuits, sensors and code, then invent something of their own.',
  openGraph: { title: 'Wonder to Build', description: 'Build something the world has never seen.', type: 'website', images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#14213D' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      </body>
    </html>
  );
}
