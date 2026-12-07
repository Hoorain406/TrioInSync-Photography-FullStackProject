import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type Service = { number: string; title: string; description: string; includes: string[]; price: string };

export default function ServiceCard({ service }: { service: Service }) {
  return <article className="service-card"><p className="eyebrow">{service.number} / PHOTOGRAPHY</p><h3>{service.title}</h3><p>{service.description}</p><ul>{service.includes.map(item => <li key={item}>{item}</li>)}</ul><div className="service-card-bottom"><span>{service.price}</span><Link href={`/services?service=${encodeURIComponent(service.title)}`} aria-label={`Book ${service.title}`}><ArrowUpRight /></Link></div></article>;
}