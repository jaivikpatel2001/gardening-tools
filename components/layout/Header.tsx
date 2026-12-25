"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ProductsMenu } from "@/components/layout/ProductsMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { TopBar } from "@/components/layout/TopBar";
import { Button } from "@/components/ui/Button";
import { primaryNav } from "@/data/navigation";
import { useScrollThreshold } from "@/hooks/useScrollThreshold";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { isPageVisible, visibleLinks } from "@/lib/visibility";
import type { ProductMenuLink, SocialChannel } from "@/types/content";

const SCROLL_THRESHOLD = 24;

/**
 * Sticky two-level header: a slim deep-green information bar over a white
 * navigation bar with a hairline underneath, on every page. Past the scroll
 * threshold the information bar folds away and the navigation bar tightens, so
 * the sticky header gets back to one row; nothing else about it changes
 * between pages: same navigation, same order, same actions.
 *
 * Only `height` and `box-shadow` transition, and the scrolled state re-renders
 * once per threshold crossing, never per scroll frame.
 *
 * `productMenu` is resolved from the catalogue in the root layout, on the
 * server, and passed in. The header and the mobile sheet are client components,
 * so neither may import `lib/catalogue.ts`; handing them plain labels and
 * hrefs is what keeps the range out of the browser bundle.
 */
export function Header({
  productMenu,
  socialChannels,
}: {
  productMenu: readonly ProductMenuLink[];
  socialChannels: readonly SocialChannel[];
}) {
  const scrolled = useScrollThreshold(SCROLL_THRESHOLD);
  const pathname = usePathname();
  // Unreleased pages never reach the menu. The flags are inlined at build time,
  // so a withdrawn page is absent from the markup rather than hidden by CSS.
  const navItems = visibleLinks(primaryNav);
  // Product pages share one visibility flag, so filtering the top level is
  // enough: if Products is withdrawn the whole menu goes with it.
  const productItems = visibleLinks(productMenu) as ProductMenuLink[];
  // The enquiry routes land on the Contact page once it is released, and on
  // the Home contact section until then, so neither ever points at a 404.
  const enquiryHref = isPageVisible("contact") ? routes.contact : routes.homeSection("contact");
  const whatsapp = socialChannels.find((channel) => channel.label === "WhatsApp");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-hairline bg-surface transition-shadow duration-300",
        scrolled && "shadow-card",
      )}
    >
      <TopBar enquiryHref={enquiryHref} whatsapp={whatsapp} collapsed={scrolled} />

      <div
        className={cn(
          "container-page flex items-center justify-between gap-6 transition-[height] duration-300 ease-[var(--ease-soft)]",
          scrolled ? "h-[68px]" : "h-[76px]",
        )}
      >
        <Logo />

        {/* Full navigation from the tablet breakpoint up. The CTA holds back
            until desktop, where there is room for it beside five nav items. */}
        <nav aria-label="Primary" className="hidden sm:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;

              // Products opens a menu instead of navigating. "All Products"
              // inside it is what goes to the listing page.
              if (item.href === routes.products) {
                return (
                  <li key={item.href}>
                    <ProductsMenu
                      label={item.label}
                      allLabel="All Products"
                      allHref={routes.products}
                      items={productItems}
                      active={pathname.startsWith(routes.products)}
                    />
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group/nav relative inline-flex h-11 items-center px-2.5 font-body text-[1.0625rem] font-semibold transition-colors duration-200 lg:px-3.5 lg:text-[1.125rem]",
                      active ? "text-ink" : "text-body hover:text-ink",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2.5 bottom-2 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300 ease-[var(--ease-soft)] lg:inset-x-3.5",
                        active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          {/* `max-lg:hidden` rather than `hidden lg:inline-flex`: Button's base
              class already sets `inline-flex`, and between two unconditional
              display utilities Tailwind's sort order lets `inline-flex` win. A
              variant is emitted later in the sheet, so it reliably wins. */}
          <Button href={enquiryHref} className="max-lg:hidden">
            Get in Touch
          </Button>
          <MobileMenu productMenu={productItems} socialChannels={socialChannels} enquiryHref={enquiryHref} />
        </div>
      </div>
    </header>
  );
}
