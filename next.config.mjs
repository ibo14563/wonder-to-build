/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pictures are already resized and compressed by scripts/photos.py.
  images: { unoptimized: true },
  poweredByHeader: false,

  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },

  // Addresses from the first version of the site keep working.
  async redirects() {
    return [
      { source: '/kit-shop', destination: '/course#kit', permanent: false },
      { source: '/get-involved', destination: '/join', permanent: false },
      { source: '/support', destination: '/partners', permanent: false },
      { source: '/donate', destination: '/partners', permanent: false },
    ];
  },
};

export default nextConfig;
