import { CalendarCheck, Hand, Layers, ShieldCheck } from "lucide-react";

import type { Benefit } from "@/types/content";

export const benefits: Benefit[] = [
  {
    index: "01",
    icon: ShieldCheck,
    title: "Durable Construction",
    description:
      "Forged and solid-socket heads, seasoned hardwood handles, and joins that do not work loose after a full monsoon.",
  },
  {
    index: "02",
    icon: Hand,
    title: "Comfortable Handling",
    description:
      "Weight and balance tested in real beds, so an afternoon of work in forty-degree heat does not end in sore wrists.",
  },
  {
    index: "03",
    icon: Layers,
    title: "Practical Design",
    description:
      "Every blade shape, handle length and edge angle exists because the job asks for it. Nothing is there for decoration.",
  },
  {
    index: "04",
    icon: CalendarCheck,
    title: "Built for Everyday Use",
    description:
      "Specified for daily commercial work first, which is why they hold up so easily to a weekend terrace garden.",
  },
];
