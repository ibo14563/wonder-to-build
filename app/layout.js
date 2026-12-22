import '@fontsource-variable/rubik';
import '@fontsource-variable/nunito-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL('https://wonder-to-build-site.vercel.app'),
  title: { default: 'Wonder to Build: hands-on electronics and code at Impact Hub Duhok', template: '%s | Wonder to Build' },
  description: 'A hands-on course at Impact Hub Duhok where students aged 13 to 17 learn circuits, sensors and code, then invent something of their own.',
  openGraph: { title: 'Wonder to Build', description: 'Build something the world has never seen.', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#14213D' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
