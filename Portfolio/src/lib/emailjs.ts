import emailjs from "@emailjs/browser";

import type { ContactMessage } from "./contact-message";

// EmailJS browser keys are publishable by design.
const EMAILJS_SERVICE_ID = "service_d0kwzri";
const EMAILJS_TEMPLATE_ID = "template_dsjqmp5";
const EMAILJS_PUBLIC_KEY = "8NMR53NESzjpRVBRp";

export function sendContactEmail(msg: ContactMessage) {
  return emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      name: msg.name,
      from_name: msg.name,
      email: msg.email,
      from_email: msg.email,
      reply_to: msg.email,
      subject: msg.subject,
      title: msg.subject,
      message: msg.message,
      time: new Date().toLocaleString(),
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );
}
