import next from 'eslint-config-next/core-web-vitals';

const config = [
  ...next,
  { ignores: ['.next/**', 'node_modules/**'] },
  // Pictures are prepared by hand with srcset, so plain <img> is intended.
  { rules: { '@next/next/no-img-element': 'off' } },
];

export default config;
