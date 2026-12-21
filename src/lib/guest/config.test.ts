import { describe, expect, it } from "vitest";

import { guestPhotoRef, parseGuestPhotoRef } from "@/lib/guest/config";

describe("guest photo refs", () => {
  it("round-trips resume id", () => {
    const id = "550e8400-e29b-41d4-a716-446655440000";
    const ref = guestPhotoRef(id);
    expect(parseGuestPhotoRef(ref)).toBe(id);
  });

  it("ignores non-guest urls", () => {
    expect(parseGuestPhotoRef("https://example.com/a.jpg")).toBeNull();
  });
});