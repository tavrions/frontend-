import { heroImage } from '../data/images';
import { Photo } from './Photo';

/** Home page hero artwork (design/source/hero.svg, converted to AVIF and WebP). */
export function HeroImage() {
  return (
    <figure className="hero-visual hero-photo">
      <Photo photo={heroImage} sizes={heroImage.sizes} alt={heroImage.alt} priority />
    </figure>
  );
}
