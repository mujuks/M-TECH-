import { Breadcrumbs } from '../components/Breadcrumbs';
import { About } from '../sections/About';
import { Stats } from '../sections/Stats';
import { Why } from '../sections/Why';

export function AboutPage() {
  return (
    <div className="bg-ice pt-[72px]">
      <Breadcrumbs items={[{ label: 'About Us' }]} />
      <About />
      <Stats />
      <Why />
    </div>
  );
}
