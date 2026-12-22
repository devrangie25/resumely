export function getInitials(name: string | null | undefined, email?: string | null) {
  const trimmedName = name?.trim();
  if (trimmedName) {
    const parts = trimmedName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase();
    }
    return trimmedName.slice(0, 2).toUpperCase();
  }

  const local = email?.split("@")[0]?.trim();
  if (local) {
    return local.slice(0, 2).toUpperCase();
  }

  return "?";
}
