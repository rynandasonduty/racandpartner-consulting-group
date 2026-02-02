"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FaqSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-serif text-navy mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Common questions about our services and process.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border border-slate-200 shadow-sm">
            <AccordionTrigger className="text-navy font-semibold hover:text-gold hover:no-underline">
              What kind of startups do you help?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600">
              We specialize in assisting student-led startups and early-stage ventures, particularly those needing help with administrative governance, audit compliance for grants (like Belmawa/Kampus Merdeka), and digital foundation.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border border-slate-200 shadow-sm">
            <AccordionTrigger className="text-navy font-semibold hover:text-gold hover:no-underline">
              How does the consultation process work?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600">
              We start with a discovery call to understand your specific needs. Then, we propose a tailored strategy involving our relevant experts. Once agreed, we execute the plan with regular check-ins and transparent reporting.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border border-slate-200 shadow-sm">
            <AccordionTrigger className="text-navy font-semibold hover:text-gold hover:no-underline">
              Do you offer technical development services?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600">
              Yes, our team includes tech experts who can help with digital acceleration, including dashboard creation, website development, and integrating compliance tools into your workflow.
            </AccordionContent>
          </AccordionItem>
          
           <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border border-slate-200 shadow-sm">
            <AccordionTrigger className="text-navy font-semibold hover:text-gold hover:no-underline">
              How are your fees structured?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600">
              We understand student startup constraints. We offer flexible pricing models including project-based fees or retainer packages tailored to your funding stage.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}