import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RevealObserver from '../components/RevealObserver';

export const metadata = {
  title: 'Wonder to Build — Genuine Innovation Starts Here',
  description: 'Hands-on engineering programs that teach students to create genuine innovations, not copy existing ones. From Kurdistan to the world. 501(c)(3) status pending.',
  openGraph: {
    title: 'Wonder to Build',
    description: 'Hands-on engineering programs that teach students to create genuine innovations, not copy existing ones.',
    type: 'website',
    images: ['/images/hero-teaching.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn-primary">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
