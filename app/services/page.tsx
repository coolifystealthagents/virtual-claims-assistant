import "../typography.css";
import type { Metadata } from 'next';
import ServiceOverview from "./ServiceOverview";

const title = 'Claims support services';
const description = 'Explore 32 focused remote claims support services with defined inputs, outputs, controls, and decision boundaries.';
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: '/services', images: [{ url: '/claims/services-map.svg', alt: 'Claims support workflow map' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/claims/services-map.svg'] }
};
export default function ServicesPage() { return <main data-typography-page="services" id="main-content" tabIndex={-1} className="lg-page lg-services"><ServiceOverview/></main>; }
