import { getTrail, trails } from "@/lib/trails";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import type { Metadata } from "next";

// TODO (Task 1): export generateStaticParams that returns one { slug } for every trail.
export function generateStaticParams(){
  return trails.map((t) => ({slug: t.slug}));
}
// TODO (Task 1): if getTrail(params.slug) finds nothing, call notFound().
// TODO (Task 3b): load components/MapBox.tsx with next/dynamic (ssr: false, loading shows "Loading map...").
const AreaMap = dynamic(() => import("@/components/MapBox"),{
  ssr: false,
  loading: () => <p>Loading map...</p>,
});
// TODO (Task 4a): export generateMetadata that returns a title and an openGraph block, both using the trail name.

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const trail = getTrail(params.slug);
  const title = trail ? trail.name : "Trail not found";
  return {
    title,
    openGraph: { title },
  };
}

export default function TrailPage({ params }: { params: { slug: string } }) {
  const trail = getTrail(params.slug);
  if (!trail){
    notFound();
  }
  return (
    <div>
      <h1>{trail?.name}</h1>
      <p className="meta">{trail?.region} · {trail?.difficulty} · {trail?.lengthKm} km</p>
      <p>{trail?.summary}</p>
      <AreaMap region={trail.region} />
    </div>
  );
}
