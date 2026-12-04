import { Breadcrumbs } from '../components/Breadcrumbs';
import { Pricing } from '../sections/Pricing';

export function PricingPage() {
  return (
    <div className="bg-navy pt-[72px]">
      <Breadcrumbs items={[{ label: 'Pricing' }]} tone="dark" />
      <Pricing />
    </div>
  );
}
