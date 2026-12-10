import type { Metadata } from 'next';
import { I2icNewsletterPage } from '@/components/i2ic-newsletter';

const title = 'I2IC Yearly Magazine — Editorial Design | Tanvi Bhadane';
const description =
  'Interactive 28-page digital flipbook for the I2IC VIIT A.Y. 2023–2024 Yearly Magazine designed in Canva, exploring editorial layout, visual storytelling, and information hierarchy.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'article',
  },
};

export default function I2icNewsletterRoute() {
  return <I2icNewsletterPage />;
}
