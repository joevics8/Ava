import type { Metadata } from 'next';
import { Breadcrumbs, JsonLd, PageShell } from '@/components/site/PageShell';
import { breadcrumbLd, graphLd, pageMetadata, webPageLd } from '@/lib/seo';
import { POLICIES_UPDATED } from '@/lib/site';

// Shared shell for the English technical pages (About, Contact, policies).
// Keeps their metadata, breadcrumbs and JSON-LD identical so none can drift.

export function infoMetadata(path: string, title: string, description: string): Metadata {
  return pageMetadata({ lang: 'en', path, title, description });
}

export function InfoPage({ path, title, description, type = 'WebPage', updated = true, children }: {
  path: string; title: string; description: string; type?: 'WebPage' | 'AboutPage'; updated?: boolean; children: React.ReactNode;
}) {
  const ld = graphLd([
    webPageLd(path, title, description, 'en', { type }),
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: title, path }]),
  ]);
  return (
    <PageShell lang="en">
      <JsonLd data={ld} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: title }]} />
      <article className="prose-ava">
        <h1 className="font-display text-4xl font-bold tracking-tight">{title}</h1>
        {updated && <p>Last updated: {POLICIES_UPDATED}</p>}
        {children}
      </article>
    </PageShell>
  );
}
