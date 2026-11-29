import { describe, expect, it } from "vitest";

import { contactMessageSchema } from "@/lib/contact-message";

const validMessage = {
  name: "Portfolio Visitor",
  email: "visitor@example.com",
  subject: "Project enquiry",
  message: "I would like to discuss a project.",
};

describe("Contact message validation", () => {
  it("trims the sender details before storing them", () => {
    const result = contactMessageSchema.parse({
      name: "  Portfolio Visitor  ",
      email: "  visitor@example.com  ",
      subject: "  Project enquiry  ",
      message: "  I would like to discuss a project.  ",
    });

    expect(result).toEqual(validMessage);
  });

  it("rejects an invalid sender email address", () => {
    expect(() => contactMessageSchema.parse({ ...validMessage, email: "not-an-email" })).toThrow();
  });

  it("rejects messages longer than 5000 characters", () => {
    expect(() => contactMessageSchema.parse({ ...validMessage, message: "a".repeat(5001) })).toThrow();
  });
});
