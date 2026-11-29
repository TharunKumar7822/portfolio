import { createServerFn } from "@tanstack/react-start";

import { contactMessageSchema } from "./contact-message";

export const submitContactMessage = createServerFn({ method: "POST" })
  .validator((data) => contactMessageSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: submission, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert(data)
      .select("id")
      .single();

    if (error) {
      console.error("Unable to save contact submission", error);
      throw new Error("Your message could not be saved. Please try again.");
    }

    return { id: submission.id, emailSent: false };
  });
