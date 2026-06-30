import * as React from "react"
import { STATISTICS_SECTION } from "@/constants/home"

export function StatisticsSection() {
  return (
    <section className="bg-[#0F172A] py-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 md:divide-x md:divide-white/20">
          {STATISTICS_SECTION.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center px-4">
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-3">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-white/70 font-semibold uppercase tracking-wider font-sans">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
