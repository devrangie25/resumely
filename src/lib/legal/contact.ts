/** Privacy / data-protection contact for policies and rights requests (server-readable). */
export function getPrivacyContactEmail(): string | null {
  const raw =
    process.env.PRIVACY_CONTACT_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL?.trim();
  return raw && raw.length > 0 ? raw : null;
}

/** When false, the policy page should not be indexed until a contact inbox is configured. */
export function isPrivacyPolicyPublished(): boolean {
  return getPrivacyContactEmail() !== null;
}

/** Same publication gate as the Privacy Policy (shared legal contact inbox). */
export function isTermsOfUsePublished(): boolean {
  return isPrivacyPolicyPublished();
}

/** Optional registered business or legal entity name shown in legal pages. */
export function getLegalEntityName(): string | null {
  const raw = process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME?.trim();
  return raw && raw.length > 0 ? raw : null;
}