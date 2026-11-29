import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button, bottom-right on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi Alec Fourie Attorneys, I would like some legal assistance.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="wa-float fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-[#0b3d1f] shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 md:right-6 md:bottom-6 md:size-16"
    >
      <WhatsAppIcon className="size-7 md:size-8" />
    </a>
  );
}
