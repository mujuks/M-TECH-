import { Breadcrumbs } from '../components/Breadcrumbs';
import { Classes } from '../sections/Classes';

export function ClassesPage() {
  return (
    <div className="bg-navy pt-[72px]">
      <Breadcrumbs items={[{ label: 'Classes' }]} tone="dark" />
      <Classes />
    </div>
  );
}
