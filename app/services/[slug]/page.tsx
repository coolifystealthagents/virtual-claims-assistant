import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceCorePage } from '@/components/CorePages';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';

function originalParams() { return site.services.map(({ slug }) => ({ slug })); }
async function originalMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  const url = `/services/${service.slug}`;
  return {
    title: service.name,
    description: service.socialDescription,
    alternates: { canonical: url },
    openGraph: { title: service.name, description: service.socialDescription, url, images: [{ url: service.heroImage, alt: service.heroAlt }] },
    twitter: { card: 'summary_large_image', title: service.name, description: service.socialDescription, images: [service.heroImage] }
  };
}
async function OriginalService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  return <ServiceCorePage service={service} />;
}
import {serviceRecords,serviceMeta,ServiceGuide} from "../_guide/Guide";
type ServiceProps=Parameters<typeof OriginalService>[0];
export async function generateStaticParams(){const previous=await originalParams();return [...new Set([...previous.map(item=>item.slug),...Object.keys(serviceRecords)])].map(slug=>({slug}));}
export async function generateMetadata(props:ServiceProps){const {slug}=await props.params;return Object.prototype.hasOwnProperty.call(serviceRecords,slug)?serviceMeta(serviceRecords[slug]):originalMetadata(props);}
export default async function PublishedService(props:ServiceProps){const {slug}=await props.params;return Object.prototype.hasOwnProperty.call(serviceRecords,slug)?<ServiceGuide page={serviceRecords[slug]}/>:OriginalService(props);}
