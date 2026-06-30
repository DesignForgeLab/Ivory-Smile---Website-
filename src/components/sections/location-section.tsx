import * as React from "react"
import Image from "next/image"
import { LOCATION_SECTION } from "@/constants/home"
import { SectionHeading } from "@/components/shared/section-heading"
import { MapPin, Phone, Mail } from "lucide-react"

export function LocationSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div className="space-y-12 lg:pr-12">
          <SectionHeading title={LOCATION_SECTION.title} align="left" />
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="pt-1">
                <h4 className="text-xl font-heading font-semibold text-foreground mb-2">{LOCATION_SECTION.addressTitle}</h4>
                <p className="text-muted-foreground whitespace-pre-line text-lg">{LOCATION_SECTION.address}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="pt-1">
                <h4 className="text-xl font-heading font-semibold text-foreground mb-2">{LOCATION_SECTION.phoneTitle}</h4>
                <p className="text-muted-foreground text-lg">{LOCATION_SECTION.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="pt-1">
                <h4 className="text-xl font-heading font-semibold text-foreground mb-2">{LOCATION_SECTION.emailTitle}</h4>
                <p className="text-muted-foreground text-lg">{LOCATION_SECTION.email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full h-[400px] md:h-[600px] rounded-[2rem] overflow-hidden shadow-soft">
          {/* Using a placeholder for the map image */}
          <Image
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop"
            alt="Clinic Map"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

      </div>
    </section>
  )
}
