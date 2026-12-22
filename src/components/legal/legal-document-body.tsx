import type {
  PrivacyPolicyBlock,
  PrivacyPolicySection,
} from "@/lib/legal/privacy-policy";

function renderBlock(block: PrivacyPolicyBlock, index: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={index} className="leading-7 text-muted-foreground">
          {block.text}
        </p>
      );
    case "subheading":
      return (
        <h3
          key={index}
          className="font-heading text-base font-semibold tracking-tight text-foreground"
        >
          {block.text}
        </h3>
      );
    case "list":
      return (
        <ul
          key={index}
          className="list-disc space-y-2 pl-5 leading-7 text-muted-foreground"
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

type LegalDocumentBodyProps = {
  sections: PrivacyPolicySection[];
  contactSlot?: React.ReactNode;
};

export function LegalDocumentBody({
  sections,
  contactSlot,
}: LegalDocumentBodyProps) {
  return (
    <article className="space-y-12">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="scroll-mt-24 space-y-4"
        >
          <h2
            id={`${section.id}-heading`}
            className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            {section.title}
          </h2>
          <div className="space-y-4">
            {section.blocks.map((block, index) => renderBlock(block, index))}
            {section.id === "contact" ? contactSlot : null}
          </div>
        </section>
      ))}
    </article>
  );
}