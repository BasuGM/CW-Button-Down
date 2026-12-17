import { Suspense } from "react";
import { interiorPaths } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return interiorPaths.map((path) => ({
    slug: path.split("/").filter(Boolean),
  }));
}

async function Interior({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const title = slug[slug.length - 1].replace(/-/g, " ");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-32 pb-24">
      <h1 className="text-4xl leading-none font-black tracking-[-0.03em] capitalize">{title}</h1>
      <p className="mt-6 text-xl text-gray-600">
        This is a local stand-in so the navigation resolves. It is not connected to Button Down.
      </p>
    </main>
  );
}

export default function InteriorPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <Suspense fallback={<main className="flex-1 pt-32" />}>
      <Interior params={params} />
    </Suspense>
  );
}
