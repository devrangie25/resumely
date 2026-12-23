/**
 * Shared block and section types for Resumely legal documents.
 * Both Privacy Policy and Terms of Use use these types.
 * Import from here; do not duplicate the definitions in document content modules.
 */
export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "subheading"; text: string };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export function legalDocumentTocItems(
  sections: LegalSection[],
): { id: string; title: string }[] {
  return sections.map(({ id, title }) => ({ id, title }));
}
