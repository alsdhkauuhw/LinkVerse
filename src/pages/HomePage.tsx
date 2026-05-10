import { HeroFragment } from '../components/home/HeroFragment';
import { InfoPanel } from '../components/home/InfoPanel';
import { LinkGrid } from '../components/home/LinkGrid';
import { DecoLayer } from '../components/home/DecoLayer';

export function HomePage() {
  return (
    <>
      <DecoLayer />
      <HeroFragment />
      <InfoPanel />
      <LinkGrid />
    </>
  );
}
