import {
  BadgeCheck,
  Clock,
  Eraser,
  Gem,
  House,
  Landmark,
  Scale,
  ShieldCheck,
  Split,
  Users,
  type LucideIcon,
} from "lucide-react";
import { siFacebook, siWhatsapp } from "simple-icons";

const serviceIcons: Record<string, LucideIcon> = {
  scale: Scale,
  clock: Clock,
  landmark: Landmark,
  rings: Gem,
  users: Users,
  split: Split,
  shield: ShieldCheck,
  eraser: Eraser,
  home: House,
  badge: BadgeCheck,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = serviceIcons[name] ?? Scale;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d={siFacebook.path} />
    </svg>
  );
}
