import { Mail, MapPin, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/decor/SocialIcons";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { LeafSprig } from "@/components/home/LeafSprig";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { env } from "@/config/env";
import { site } from "@/config/site";
import { sectionCopy } from "@/data/home";
import { officeMapHref } from "@/lib/maps";
import { buildWhatsAppHref } from "@/lib/whatsapp";

/**
 * The page closes on the ways to reach the business and the enquiry form
 * itself, so the last thing a visitor sees is a way to get in touch rather than
 * a slogan. Every fact is read from `config/site.ts`; WhatsApp appears only
 * when its number is configured, exactly as it does everywhere else.
 */
export function ContactSection() {
  const { contact } = site;
  const copy = sectionCopy.contact;
  const whatsappHref = env.whatsappNumber
    ? buildWhatsAppHref(env.whatsappNumber, site.whatsapp.defaultMessage)
    : null;

  const { street, area, locality, region } = contact.address;
  const channels = [
    ...contact.phones.map((phone) => ({
      icon: Phone,
      label: `Mobile (${phone.department})`,
      value: phone.number,
      href: phone.href,
    })),
    { icon: Mail, label: "Email", value: contact.email, href: contact.emailHref },
    ...(whatsappHref ? [{ icon: WhatsAppIcon, label: "WhatsApp", value: "Message Us", href: whatsappHref }] : []),
    { icon: MapPin, label: "Office Address", value: `${street}, ${area}, ${locality}, ${region}`, href: officeMapHref },
  ];

  return (
    <Section id="contact" tone="elevated" labelledBy="contact-heading" className="scroll-mt-28 overflow-hidden">
      <LeafSprig corner="bottom-right" />
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-0">
        <Reveal className="lg:border-r lg:border-hairline-strong lg:pr-12 xl:pr-16">
          <SectionHeading id="contact-heading" eyebrow={copy.eyebrow} title={copy.heading} accent={copy.accent} description={copy.body} />

          <ul className="mt-8 flex flex-col">
            {channels.map((channel) => {
              const Icon = channel.icon;
              const external = channel.href.startsWith("https");
              return (
                <li key={channel.href} className="border-t border-hairline-strong">
                  <a
                    href={channel.href}
                    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group flex items-start gap-5 py-4"
                  >
                    <Icon aria-hidden="true" className="mt-2 size-6 shrink-0 text-brand" strokeWidth={1.6} />
                    <span className="min-w-0">
                      <span className="block text-caption text-muted">{channel.label}</span>
                      <span className="block break-words text-body-md font-semibold text-ink transition-colors duration-200 group-hover:text-brand">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.06} className="lg:pl-12 xl:pl-16">
          <div className="rounded-2xl border border-hairline bg-surface p-5 shadow-card sm:p-8 lg:p-10">
            <EnquiryForm />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
