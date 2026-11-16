import { ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { site, waLink, waMessages } from "@/config/site";

export default function Page() {
  return (
    <section className="pb-24 pt-36">
      <div className="container-x mb-8 sm:mb-10">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-accent/30 bg-gradient-to-r from-primary to-secondary px-6 py-6 text-primary-foreground shadow-soft sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex gap-1 text-accent" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-accent" />
              ))}
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Give Us Your Rating
            </h2>
            <p className="mt-1 text-sm text-primary-foreground/75">
              Travelled with us? Share your experience on Google.
            </p>
          </div>
          <Button asChild variant="gold" size="xl" className="shrink-0">
            <a
              href={site.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="google_review_click"
              data-analytics-source="contact_top"
            >
              Rate Us on Google
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      </div>

      <div className="container-x grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 text-4xl text-primary md:text-5xl">
            Your Next Adventure Is Just One Enquiry Away.
          </h1>
          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <Phone className="text-accent" />
              <span className="flex flex-col gap-1">
                <a href={`tel:${site.phone}`}>{site.phone}</a>
                <a href={`tel:${site.phoneSecondary}`}>{site.phoneSecondary}</a>
              </span>
            </li>
            <li className="flex gap-4">
              <Mail className="text-accent" />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className="flex gap-4">
              <MapPin className="text-accent" />
              {site.address}
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="navy" size="xl">
              <a href={waLink(waMessages.general)} target="_blank" rel="noreferrer">
                <MessageCircle />
                Chat on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="xl"
              className="font-semibold uppercase tracking-wider text-xs"
            >
              <a href={`tel:${site.phone}`}>
                <Phone />
                Call Us
              </a>
            </Button>
          </div>
        </div>
        <div className="rounded-2xl bg-card p-8 shadow-soft lg:col-span-3">
          <EnquiryForm />
        </div>
      </div>

      <div className="container-x mt-12">
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft lg:grid lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="eyebrow">Visit our office</p>
            <h2 className="mt-3 text-3xl text-primary sm:text-4xl">Meet us in Roorkee</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Visit our office to discuss your itinerary, hotel preferences and travel plans with
              our holiday specialists.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-muted/60 p-4 text-sm leading-relaxed text-primary">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>{site.address}</span>
            </div>
            <Button asChild variant="gold" size="xl" className="mt-6 w-fit">
              <a href={site.mapsUrl} target="_blank" rel="noreferrer">
                <Navigation className="size-4" />
                Get directions
              </a>
            </Button>
          </div>

          <div className="min-h-[22rem] overflow-hidden border-t border-border lg:min-h-[28rem] lg:border-l lg:border-t-0">
            <iframe
              title={`${site.name} office location on Google Maps`}
              src={site.mapEmbedUrl}
              className="h-full min-h-[22rem] w-full border-0 lg:min-h-[28rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
