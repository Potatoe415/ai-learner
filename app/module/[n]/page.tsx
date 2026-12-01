import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LessonFromUrl } from "@/components/LessonView";
import ModuleOverview from "@/components/ModuleOverview";
import { MODULES, getModule } from "@/lib/curriculum";

export const dynamicParams = false;

export function generateStaticParams() {
  return MODULES.map((m) => ({ n: String(m.n) }));
}

export default async function ModulePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const module = Number(n);
  if (!Number.isInteger(module) || !getModule(module)) notFound();
  return (
    <Suspense fallback={<ModuleOverview module={module} />}>
      <LessonFromUrl module={module} />
    </Suspense>
  );
}
