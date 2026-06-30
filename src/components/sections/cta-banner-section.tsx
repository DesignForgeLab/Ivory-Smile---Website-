import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { CTA_BANNER_SECTION } from "@/constants/home"
import { buttonVariants } from "@/lib/button-variants"
import { cn } from "@/lib/utils"

export function CtaBannerSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="bg-[#0F172A] rounded-[2.5rem] overflow-hidden relative flex flex-col md:flex-row items-center justify-between p-12 md:p-16 lg:p-24 shadow-2xl">
          
          <div className="relative z-10 flex flex-col items-start gap-6 max-w-xl text-white">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold leading-tight whitespace-pre-line">
              {CTA_BANNER_SECTION.title}
            </h2>
            <p className="text-white/70 text-lg font-sans">
              {CTA_BANNER_SECTION.subtitle}
            </p>
            <Link href={CTA_BANNER_SECTION.ctaLink} className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-4 shadow-soft")}>
                {CTA_BANNER_SECTION.ctaText}
            </Link>
          </div>

          <div className="hidden md:block absolute right-0 bottom-0 w-1/3 max-w-[400px] h-full z-0">
            <Image
              src="/nurse-placeholder.svg"
              alt="Friendly dental professional"
              fill
              className="object-contain object-bottom"
              sizes="(max-width: 1024px) 50vw, 33vw"
            />
          </div>
          
        </div>
      </div>
    </section>
  )
}
