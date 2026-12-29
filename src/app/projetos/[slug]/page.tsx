import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/CaseStudyView";
import { caseStudies } from "@/data/content";

interface PageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return {};

  const title = `${study.name} | Daniel Meireles`;
  const description = study.pt.summary;
  return { title, description, openGraph: { title, description, type: "article" } };
}

export default function CaseStudyPage({ params }: PageProps) {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) notFound();

  return <CaseStudyView study={study} />;
}
