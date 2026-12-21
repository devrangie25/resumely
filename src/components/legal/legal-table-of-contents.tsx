type TocItem = {
  id: string;
  title: string;
};

type LegalTableOfContentsProps = {
  items: TocItem[];
  /** Collapse behind a disclosure (recommended on small screens). */
  collapsible?: boolean;
};

const linkClassName =
  "block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ul className="mt-3 max-h-[min(70vh,32rem)] space-y-0.5 overflow-y-auto overscroll-contain pr-1 lg:max-h-[min(70vh,32rem)]">
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className={linkClassName}>
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LegalTableOfContents({
  items,
  collapsible = false,
}: LegalTableOfContentsProps) {
  if (collapsible) {
    return (
      <details className="group rounded-xl border border-border/80 bg-muted/20 p-4 open:pb-4">
        <summary className="cursor-pointer list-none text-xs font-medium uppercase tracking-wide text-muted-foreground marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            On this page
            <span className="text-[10px] font-normal normal-case text-muted-foreground group-open:hidden">
              (show sections)
            </span>
          </span>
        </summary>
        <TocList items={items} />
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents" className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        On this page
      </p>
      <TocList items={items} />
    </nav>
  );
}