import { contact } from "@/config/brand";
import type { Dictionary } from "@/i18n/getDictionary";
import { Icon } from "@/components/ui";

/** Sticky call / WhatsApp bar for phones — the primary action is never more than a tap away. */
export function MobileBar({ dict }: { dict: Dictionary }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-sand-50/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <a href={`tel:${contact.phone}`} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-sand-300 bg-white text-sm font-semibold text-ink">
          <Icon name="phone" className="h-4 w-4" />
          {dict.cta.call}
        </a>
        <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-xl bg-brand-800 text-sm font-semibold text-white">
          <Icon name="whatsapp" className="h-4 w-4" />
          {dict.cta.book}
        </a>
      </div>
    </div>
  );
}
