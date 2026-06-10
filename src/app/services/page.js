import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';

export const metadata = {
  title: 'Services — Seera Portfolio',
  description: 'End-to-end design solutions tailored to your unique needs and objectives.',
};

export default function ServicesPage() {
  return (
    <>
      <Services />
      <Testimonials />
    </>
  );
}
