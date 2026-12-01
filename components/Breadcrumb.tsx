"use client";

// Where the learner is in the trail, under the site header (as on Petit Path): trail › module › unit.
// Each step links back. Uses `?unit=`, so it needs a Suspense boundary on static pages.

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { TRAIL, getModule } from "@/lib/curriculum";

export default function Breadcrumb() {
  const path = usePathname();
  const raw = useSearchParams().get("unit");
  const mod = getModule(Number(/^\/module\/(\d+)/.exec(path)?.[1]));
  const unit = mod && raw !== null && /^\d$/.test(raw) ? mod.units[Number(raw)] : undefined;
  const list = [{ label: TRAIL.name, href: "/trail" }];
  if (mod) list.push({ label: mod.title, href: `/module/${mod.n}` });
  if (mod && unit) list.push({ label: unit, href: `/module/${mod.n}?unit=${raw}` });
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {list.map((c, i) => (
          <li key={c.href}>
            <Link href={c.href} aria-current={i === list.length - 1 ? "page" : undefined}>{c.label}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
