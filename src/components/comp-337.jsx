import { PlusIcon } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";

const items = [
  {
    content:
      "Truck’N Roll provides round-the-clock service, day and night, keeping your logistics running smoothly. All our vehicles are equipped with advanced trackers for 24/7 cargo monitoring.",
    id: "1",
    title: "Night shift?",
  },
  {
    content:
      "Rain, wind, or snow? Our team adjusts routes and schedules in real time so your tours stay on track.",
    id: "2",
    title: "Weather reroutes?",
  },
  {
    content:
      "New venue, new plan, our crew quickly reconfigures your transport and schedule to keep everything running seamlessly.  ",
    id: "3",
    title: "Venue change mid-tour?",
  },
  {
    content:
      "An extra stop? No problem. We integrate it into your tour without disrupting the rest of the schedule.",
    id: "4",
    title: "Need to add a stop?",
  },
  {
    content:
      "100% of our trucks are equipped with built-in generators, exceeding industry environmental standards.",
    id: "5",
    title: "Our fleet drives greener?",
  }
];

export default function Component() {
  return (
    <div className="space-y-4">
      <Accordion className="w-full" collapsible defaultValue="3" type="single">
        {items.map((item) => (
          <AccordionItem className="py-2" key={item.id} value={item.id}>
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger
                className="[&>svg]:-order-1 flex flex-1 hover:text-white/80 cursor-pointer font-[helvetica] items-center gap-4 rounded-md py-2 text-left font-semibold text-2xl leading-6 outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-state=open]>svg>path:last-child]:rotate-90 [&[data-state=open]>svg>path:last-child]:opacity-0 [&[data-state=open]>svg]:rotate-180">
                {item.title}
                <PlusIcon
                  aria-hidden="true"
                  className="pointer-events-none shrink-0 opacity-60 transition-transform duration-200"
                  size={16} />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionContent className="ps-7 pb-2 text-xl  text-muted-foreground">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
