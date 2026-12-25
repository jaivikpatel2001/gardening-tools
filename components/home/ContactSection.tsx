import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { env } from "@/config/env";
import { site } from "@/config/site";
import { sectionCopy } from "@/data/home";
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

  const channels = [
    ...contact.phones.map((phone) => ({ icon: Phone, label: "Mobile", value: phone.number, href: phone.href })),
    { icon: Mail, label: "Email", value: contact.email, href: contact.emailHref },
    ...(whatsappHref ? [{ icon: MessageCircle, label: "WhatsApp", value: "Message us", href: whatsappHref }] : []),
  ];

  return (
    <Section id="contact" tone="elevated" labelledBy="contact-heading" className="scroll-mt-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="contact-heading" eyebrow={copy.eyebrow} title={copy.heading} accent={copy.accent} description={copy.body} />

          <ul className="mt-8 flex flex-col">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.href} className="border-t border-hairline">
                  <a
                    href={channel.href}
                    className="group flex items-center gap-4 py-4 transition-colors duration-200 hover:text-ink"
                  >
                    <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-brand" strokeWidth={1.6} />
                    <span className="min-w-0">
                      <span className="block text-caption text-muted">{channel.label}</span>
                      <span className="block text-body-md font-semibold text-ink">{channel.value}</span>
                    </span>
                  </a>
                </li>
              );
            })}
            <li className="flex items-start gap-4 border-y border-hairline py-4">
              <MapPin aria-hidden="true" className="mt-1 h-[18px] w-[18px] shrink-0 text-brand" strokeWidth={1.6} />
              <span>
                <span className="block text-caption text-muted">Address</span>
                <address className="mt-0.5 text-body-md not-italic text-ink">
                  {contact.address.street}, {contact.address.area}
                  <br />
                  {contact.address.locality}, {contact.address.region}
                </address>
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.06} className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
          <EnquiryForm />
        </Reveal>
      </Container>
    </Section>
  );
}
