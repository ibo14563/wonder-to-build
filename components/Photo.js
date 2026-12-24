// A real photo, in the size the screen needs. The files are made by scripts/photos.py.
const heights = { 'founder-lab': 683 }; // the others are all 1024 by 768

export default function Photo({ name, alt, caption, sizes = '(max-width: 899px) 92vw, 640px', eager = false }) {
  const src = (width) => `/images/photos/${name}-${width}.webp`;
  return (
    <figure className="photo">
      {/* <picture> stops React from downloading this photo early for pages nobody has opened yet. */}
      <picture>
        <img src={src(1024)} srcSet={`${src(640)} 640w, ${src(1024)} 1024w`} sizes={sizes} alt={alt} width="1024" height={heights[name] || 768} loading={eager ? 'eager' : 'lazy'} />
      </picture>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
