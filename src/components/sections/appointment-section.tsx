"use client"

import * as React from "react"
import Image from "next/image"
import { APPOINTMENT_SECTION } from "@/constants/home"
import { Button } from "@/components/ui/button"

export function AppointmentSection() {
  return (
    <section id="book" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/dentist-examining-teeth.svg"
          alt="Dental examination"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0F172A]/85 mix-blend-multiply" />
      </div>
      
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div className="text-white space-y-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold leading-tight whitespace-pre-line">
            {APPOINTMENT_SECTION.leftTitle}
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {APPOINTMENT_SECTION.leftFeatures.map((feature, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <div className="text-primary text-xl font-semibold">{feature.label}</div>
                <div className="text-white/70">{feature.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 md:p-12 rounded-[2rem] w-full max-w-lg justify-self-center lg:justify-self-end text-foreground shadow-2xl">
          <div className="mb-8">
            <h3 className="text-3xl font-heading font-semibold mb-2 text-foreground">{APPOINTMENT_SECTION.formTitle}</h3>
            <p className="text-foreground/70 font-sans">{APPOINTMENT_SECTION.formSubtitle}</p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {APPOINTMENT_SECTION.formFields.slice(0, 2).map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label htmlFor={field.name} className="text-sm font-semibold text-foreground/80">{field.label}</label>
                  <input 
                    type={field.type} 
                    id={field.name}
                    placeholder={field.placeholder}
                    className="h-12 w-full rounded-full border border-border/50 bg-white/50 backdrop-blur-sm px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors text-foreground"
                  />
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {APPOINTMENT_SECTION.formFields.slice(2).map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label htmlFor={field.name} className="text-sm font-semibold text-foreground/80">{field.label}</label>
                  <input 
                    type={field.type} 
                    id={field.name}
                    placeholder={field.placeholder}
                    className="h-12 w-full rounded-full border border-border/50 bg-white/50 backdrop-blur-sm px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors text-foreground"
                  />
                </div>
              ))}
            </div>

            <Button type="submit" size="lg" className="w-full mt-4">
              {APPOINTMENT_SECTION.formCta}
            </Button>
          </form>
        </div>

      </div>
    </section>
  )
}
