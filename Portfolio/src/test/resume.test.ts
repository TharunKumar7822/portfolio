import { describe, expect, it } from "vitest";

import resumeDoc from "@/assets/resume-tharun-kumar.pdf.asset.json";

describe("Resume download", () => {
  it("points at the owner's uploaded resume PDF", () => {
    expect(resumeDoc.url).toBe("/documents/Tharun-Kumar-Resume.pdf");
    expect(resumeDoc.content_type).toBe("application/pdf");
    expect(resumeDoc.size).toBeGreaterThan(0);
  });
});
