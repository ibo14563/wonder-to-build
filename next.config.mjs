/** @type {import('next').NextConfig} */
const preview = process.env.NEXT_PUBLIC_PREVIEW === '1';

const nextConfig = {
  images: { unoptimized: true },
  // PREVIEW builds a folder of plain files that can be opened from any path.
  ...(preview
    ? { output: 'export', assetPrefix: './', distDir: '.next-preview' }
    : {
        async redirects() {
          return [
            { source: '/kit-shop', destination: '/course#kit', permanent: false },
            { source: '/get-involved', destination: '/join', permanent: false },
            { source: '/support', destination: '/partners', permanent: false },
            { source: '/donate', destination: '/partners', permanent: false },
          ];
        },
      }),
};

export default nextConfig;
