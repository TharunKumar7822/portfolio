export type Certificate = { title: string; issuer: string; documentUrl?: string };

// Add only the owner's supplied certificate document or public verification URL.
export const certificates: Certificate[] = [
  {
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL · Elite, 80%",
    documentUrl: "/documents/NPTEL25CS103S95930013610295998.pdf",
  },
  {
    title: "Introduction to Industry 4.0 and IIoT",
    issuer: "NPTEL · Elite, 71%",
    documentUrl: "/documents/NOC26CS160S165600358.pdf",
  },
  { title: "C Essentials", issuer: "Cisco" },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco",
    documentUrl: "/documents/IntrotoModernAIUpdate20261128-20-zz3s4w.pdf",
  },
  {
    title: "Relational Model (SQL) to MongoDB's Document Model",
    issuer: "MongoDB",
    documentUrl: "/documents/SkillsCert20261128-20-hhf1y0.pdf",
  },
  { title: "HTML & CSS", issuer: "Certiport" },
];
