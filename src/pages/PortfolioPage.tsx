import { Breadcrumbs } from '../components/Breadcrumbs';
import { Portfolio } from '../sections/Portfolio';

export function PortfolioPage() {
  return (
    <div className="bg-white pt-[72px]">
      <Breadcrumbs items={[{ label: 'Portfolio' }]} />
      <Portfolio />
    </div>
  );
}
