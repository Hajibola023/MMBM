// Contact details used in the footer and on the contact page.
export const contactDetails = [
  {
    kind: "email",
    label: "Email",
    value: "mmbmshop01@gmail.com",
    href: "mailto:mmbmshop01@gmail.com",
  },
  {
    kind: "instagram",
    label: "Instagram",
    value: "@mmbm_shop",
    href: "https://instagram.com/mmbm_shop",
  },
  {
    kind: "whatsapp",
    label: "WhatsApp",
    value: "+44 7376 957309",
    href: "https://wa.me/447376957309",
  },
] as const;

export type ContactKind = (typeof contactDetails)[number]["kind"];
