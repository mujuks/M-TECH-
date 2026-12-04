import { Breadcrumbs } from '../components/Breadcrumbs';
import { Services } from '../sections/Services';

export function ServicesPage() {
  return (
    <div className="bg-white pt-[72px]">
      <Breadcrumbs items={[{ label: 'Services' }]} />
      <Services />
    </div>
  );
}
