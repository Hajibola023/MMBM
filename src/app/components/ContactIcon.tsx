import { Mail, MessageCircle } from "lucide-react";
import type { ContactKind } from "../../data/contact";

export default function ContactIcon({ kind }: { kind: ContactKind }) {
  if (kind === "email") {
    return <Mail size={20} strokeWidth={1.6} aria-hidden="true" />;
  }

  if (kind === "whatsapp") {
    return <MessageCircle size={20} strokeWidth={1.6} aria-hidden="true" />;
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}
