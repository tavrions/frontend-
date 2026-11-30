import { logo } from '../data/images';

/** The Tavrions logo (artwork from design/source/Tavrions Logo.svg). */
export function Logo({ height = 36 }: { height?: number }) {
  return (
    <img
      className="logo-img"
      src={logo.src}
      srcSet={logo.srcSet}
      width={Math.round(height * logo.ratio)}
      height={height}
      alt="Tavrions"
      decoding="async"
    />
  );
}
