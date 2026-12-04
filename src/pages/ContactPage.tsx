import { Breadcrumbs } from '../components/Breadcrumbs';
import { Contact } from '../sections/Contact';

export function ContactPage() {
  return (
    <div className="bg-ice pt-[72px]">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      <Contact />
    </div>
  );
}
