import * as React from "react"
import { FAQ_SECTION } from "@/constants/home"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/shared/section-heading"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FaqSection() {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-[800px] mx-auto px-6 md:px-12 flex flex-col items-center">
        <Badge variant="outline" className="mb-6">{FAQ_SECTION.badge}</Badge>
        <SectionHeading title={FAQ_SECTION.title} align="center" className="mb-16 whitespace-pre-line" />

        <Accordion className="w-full space-y-4">
          {FAQ_SECTION.questions.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={idx}
              className="bg-white border border-border/50 rounded-2xl px-6 data-[panel-open]:shadow-soft transition-all duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline hover:text-primary transition-colors text-lg py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6 font-sans">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
