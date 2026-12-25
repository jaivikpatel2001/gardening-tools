import { Mail, Phone } from "lucide-react";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/decor/SocialIcons";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import type { SocialChannel } from "@/types/content";

/**
 * The slim information bar above the main header: the two mobiles and the
 * email on the left, the tagline in the centre, and the enquiry route on the
 * right, with WhatsApp beside it when its number is configured. The one deep
 * green strip in the header, so the brand colour is present on every page
 * without the header itself turning green.
 *
 * On a phone it keeps the first number and the enquiry link, which are the two
 * things worth a tap. Collapses as the page scrolls so the sticky header gets
 * back to one bar. Every fact is read from `config/site.ts`.
 */
export function TopBar({
  enquiryHref,
  whatsapp,
  collapsed,
}: {
  enquiryHref: string;
  whatsapp?: SocialChannel;
  collapsed: boolean;
}) {
  const [first, ...rest] = site.contact.phones;

  return (
    <div
      className={cn(
        "overflow-hidden bg-band text-on-band-muted transition-[height] duration-300 ease-[var(--ease-soft)]",
        collapsed ? "h-0" : "h-9",
      )}
    >
      <div className="container-page flex h-9 items-center justify-between gap-4 text-caption-sm">
        <ul className="flex min-w-0 items-center gap-x-5">
          <li className="shrink-0">
            <a href={first.href} className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-on-band">
              <Phone aria-hidden="true" className="h-3.5 w-3.5 text-on-band-accent" strokeWidth={1.8} />
              {first.number}
            </a>
          </li>
          {rest.map((phone) => (
            <li key={phone.href} className="shrink-0 max-sm:hidden">
              <a href={phone.href} className="transition-colors duration-200 hover:text-on-band">
                {phone.number}
              </a>
            </li>
          ))}
          <li className="min-w-0 max-md:hidden">
            <a
              href={site.contact.emailHref}
              className="inline-flex max-w-full items-center gap-1.5 transition-colors duration-200 hover:text-on-band"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-on-band-accent" strokeWidth={1.8} />
              <span className="truncate">{site.contact.email}</span>
            </a>
          </li>
        </ul>

        <p className="shrink-0 font-heading text-caption-sm font-bold uppercase tracking-[0.14em] text-on-band max-lg:hidden">
          {site.shortName} <span className="text-on-band-accent">{site.tagline}</span>
        </p>

        <ul className="flex shrink-0 items-center gap-x-5">
          {whatsapp ? (
            <li className="max-sm:hidden">
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-on-band"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-on-band-accent" />
                WhatsApp
              </a>
            </li>
          ) : null}
          <li>
            <Link
              href={enquiryHref}
              className="font-semibold uppercase tracking-[0.08em] text-on-band transition-colors duration-200 hover:text-on-band-accent"
            >
              Bulk Enquiry
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
