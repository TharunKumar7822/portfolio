import { describe, expect, it } from "vitest";

import { certificates } from "@/components/portfolio/certificates";

describe("Certificate documents", () => {
  it("provides all six owner-supplied certificates", () => {
    expect(certificates).toHaveLength(6);
  });

  it("links only certificates whose supplied PDFs are available locally", () => {
    const linkedCertificates = certificates.filter((certificate) => certificate.documentUrl);

    expect(linkedCertificates).toHaveLength(4);
    for (const certificate of linkedCertificates) {
      expect(certificate.documentUrl).toMatch(/^\/documents\/.+\.pdf$/);
    }
    expect(certificates.find(({ title }) => title === "C Essentials")?.documentUrl).toBeUndefined();
    expect(certificates.find(({ title }) => title === "HTML & CSS")?.documentUrl).toBeUndefined();
  });
});
