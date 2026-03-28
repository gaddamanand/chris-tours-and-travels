import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarRange,
  Globe,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  PhoneCall,
  Plane,
  Shield,
  ShipWheel,
  Sparkles,
  Star,
  Trees,
  Wallet,
} from "lucide-react"
import LeadCaptureForm from "@/components/lead-capture-form"
import VisitingCardActions from "@/components/visiting-card-actions"
import { ThemeToggle } from "@/components/theme-toggle"

const companyName = "Chris Travel & Tours Co. Ltd"
const directorName = "Baby Mathew"
const contactPhone = "+66868176921"
const whatsappThailand = "+66909274735"
const companyEmail = "christravelandtours511@gmail.com"
const visitCardUrl = "https://Chris-Travel--Tours-Co-Ltd.tourismindiab2b.com"
const companyAddress =
  "Chris Travel & Tours Co. Ltd, 27/50-51, South Pattaya Rd, Pattaya City, Pattaya, Chon Buri 20150, Thailand"

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Chris+Travel+%26+Tours+Co.+Ltd%2C+27%2F50-51%2C+South+Pattaya+Rd%2C+Pattaya+City%2C+Pattaya%2C+Chon+Buri+20150%2C+Thailand"

const destinations = [
  {
    name: "Pattaya",
    days: "3 Days",
    vibe: "Beach clubs and sunset cruising",
  },
  {
    name: "Krabi",
    days: "4 Days",
    vibe: "Limestone islands and speedboat hops",
  },
  {
    name: "Bangkok",
    days: "2 Days",
    vibe: "Temples, markets, and rooftop nights",
  },
  {
    name: "Phuket",
    days: "4 Days",
    vibe: "Island circuits and luxe stays",
  },
  {
    name: "Chiang Mai",
    days: "3 Days",
    vibe: "Highland culture and wellness retreats",
  },
  {
    name: "Chiang Rai",
    days: "3 Days",
    vibe: "Golden Triangle temples and mountain landscapes",
  },
  {
    name: "Koh Samet",
    days: "2 Days",
    vibe: "Calm turquoise water and beach reset",
  },
]

const specialties = [
  "FLIGHT BOOKING",
  "FAMILY TOUR",
  "HOTEL BOOKING",
  "CHOOSE YOUR DESTINATIONS-PATTAYA",
  "CHOOSE YOUR DESTINATIONS-KRABI",
  "CHOOSE YOUR DESTINATIONS-BANGKOK",
  "CHOOSE YOUR DESTINATIONS-PHUKET",
  "CHOOSE YOUR DESTINATIONS-CHIANG MAI",
  "CHOOSE YOUR DESTINATIONS-KOH SAMET",
  "PALACE TOUR",
  "VILLAGE TOUR",
  "TREKKING",
  "BEACHES",
  "MALABAR RESTAURANT",
]


const gallery = ["Pattaya shoreline", "Krabi islands", "Bangkok nights", "Phuket coast", "Chiang Mai hills", "Koh Samet mornings"]

export default function Home() {
  return (
    <main className="travel-canvas relative min-h-screen overflow-hidden pb-16">
      <div className="sun-glow pointer-events-none absolute inset-0 -z-10" />

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-4 flex w-[min(1160px,94%)] items-center justify-between rounded-full border border-border bg-card/75 px-5 py-3 shadow-[0_14px_34px_-22px_rgba(8,36,48,0.72)] backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/85">
            <span className="inline-flex size-8 items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-card">
              <Image src="/logo.webp" alt={`${companyName} logo`} width={22} height={22} />
            </span>
            {companyName}
          </Link>
          <div className="flex items-center gap-4">
            <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
              <a href="#destinations" className="transition hover:text-foreground">
                Destinations
              </a>
              <a href="#specialties" className="transition hover:text-foreground">
                Specialties
              </a>
              <a href="#contact" className="transition hover:text-foreground">
                Contact
              </a>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="mx-auto grid w-[min(1160px,94%)] gap-8 pb-16 pt-32 lg:grid-cols-[1.04fr_0.96fr] lg:items-end lg:pt-40">
        <div className="space-y-6">
          <p className="reveal-up text-xs font-semibold uppercase tracking-[0.26em] text-foreground/60">Thailand travel specialists</p>
          <h1 className="reveal-up font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Itineraries that feel like postcards in motion.
          </h1>
          <p className="reveal-up max-w-2xl text-base leading-relaxed text-foreground/75 sm:text-lg">
            {companyName} designs complete trips across Pattaya, Krabi, Bangkok, Phuket, Chiang Mai, and Koh Samet with real local support, clean logistics, and memorable pacing.
          </p>
          <div className="reveal-up flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5"
            >
              Build My Trip
              <ArrowRight className="size-4" />
            </a>
            <a
              href={`https://wa.me/${whatsappThailand.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground/5"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
          </div>
          <div className="reveal-up flex flex-wrap gap-2 text-xs font-medium text-foreground/70">
            <span className="rounded-full border border-foreground/15 px-3 py-1">Director: {directorName}</span>
            <span className="rounded-full border border-foreground/15 px-3 py-1">24h itinerary draft</span>
            <span className="rounded-full border border-foreground/15 px-3 py-1">Transparent pricing</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="photo-tile reveal-up relative overflow-hidden rounded-[1.8rem] p-4 sm:col-span-2">
            <Image src="/placeholder.jpg" alt="Thailand destination banner" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <span className="inline-flex w-fit rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-foreground">
                Signature Circuit
              </span>
              <p className="max-w-md text-lg font-semibold text-white sm:text-xl">
                Bangkok to Krabi to Phuket route with ferry windows, curated stays, and local coordinator backup.
              </p>
            </div>
          </article>
          <article className="photo-tile reveal-up relative h-48 overflow-hidden rounded-[1.6rem] p-4" style={{ animationDelay: "120ms" }}>
            <Image src="/placeholder.jpg" alt="Island hopping experience" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60" />
            <p className="relative z-10 mt-auto text-sm font-semibold text-white">Island Hopping</p>
          </article>
          <article className="photo-tile reveal-up relative h-48 overflow-hidden rounded-[1.6rem] p-4" style={{ animationDelay: "180ms" }}>
            <Image src="/placeholder.jpg" alt="Cultural city experience" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60" />
            <p className="relative z-10 mt-auto text-sm font-semibold text-white">Culture + City Flow</p>
          </article>
        </div>
      </section>

      <section className="mx-auto w-[min(1160px,94%)] pb-4">
        <div className="grid gap-3 rounded-3xl border border-border bg-card/70 p-4 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Plane, text: "Flight Booking" },
            { icon: BedDouble, text: "Hotel Booking" },
            { icon: ShipWheel, text: "Island Transfers" },
            { icon: Shield, text: "Visa + Support" },
          ].map((item, index) => (
            <article key={item.text} className="reveal-up flex items-center gap-3 rounded-2xl bg-card p-4" style={{ animationDelay: `${index * 90}ms` }}>
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-5" />
              </span>
              <p className="text-sm font-semibold text-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="destinations" className="mx-auto w-[min(1160px,94%)] pt-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">Choose your destinations</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">Thailand routes with clear travel rhythm.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/70">Pick one base city or stitch multiple destinations into a smooth circuit.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((city, index) => (
            <article key={city.name} className="reveal-up rounded-[1.55rem] border border-border bg-card p-5" style={{ animationDelay: `${index * 80}ms` }}>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPinned className="size-4.5" />
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {city.days}
                </span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">{city.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{city.vibe}</p>
              <a href="#contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                Plan this stop
                <ArrowUpRight className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-[min(1160px,94%)] gap-5 pt-20 lg:grid-cols-[1.08fr_0.92fr]">
        <article className="reveal-up rounded-[2rem] border border-border bg-card p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">About Us</p>
          <h3 className="mt-3 font-display text-4xl tracking-tight text-balance">From dream boards to confirmed routes.</h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Welcome to Chris Travel and Tours, your premier gateway to unforgettable global adventures. Specializing in bespoke holiday packages,
            we craft seamless travel experiences tailored to your unique desires. From the vibrant streets of Thailand to the serene landscapes
            of Uganda and the architectural wonders of Dubai, our expert team handles every detail including flight bookings, visa processing,
            and luxury hotel reservations.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            With decades of industry expertise, we prioritize your safety, comfort, and satisfaction. Whether you seek a family getaway,
            romantic escape, or cultural expedition, we bridge dreams and reality with professional, reliable, personalized service.
          </p>
        </article>

        <article className="reveal-up rounded-[2rem] border border-primary bg-primary p-7 text-primary-foreground sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Quick Contact</p>
          <div className="mt-6 space-y-3 text-sm">
            <a href={`tel:${contactPhone}`} className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 hover:bg-primary-foreground/20">
              <PhoneCall className="size-4 text-secondary" />
              {contactPhone}
            </a>
            <a
              href={`https://wa.me/${whatsappThailand.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 hover:bg-primary-foreground/20"
            >
              <MessageCircle className="size-4 text-secondary" />
              {whatsappThailand}
            </a>
            <a href={`mailto:${companyEmail}`} className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 hover:bg-primary-foreground/20">
              <Mail className="size-4 text-secondary" />
              {companyEmail}
            </a>
            <a href={visitCardUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 hover:bg-primary-foreground/20 break-all">
              <Globe className="size-4 text-secondary" />
              {visitCardUrl}
            </a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 hover:bg-primary-foreground/20">
              <MapPin className="mt-0.5 size-4 text-secondary" />
              <span>{companyAddress}</span>
            </a>
          </div>
        </article>
      </section>

      <section id="specialties" className="mx-auto w-[min(1160px,94%)] pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black">Our Specialties</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl text-black">Operational coverage from flights to beaches.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/70">Every listed service is available as a standalone booking or bundled program.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((item, index) => (
            <article key={item} className="reveal-up rounded-2xl border border-border bg-card p-4" style={{ animationDelay: `${index * 45}ms` }}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold leading-snug text-foreground">{item}</p>
                <Sparkles className="mt-0.5 size-4 shrink-0 text-secondary" />
              </div>
              <a href={`mailto:${companyEmail}?subject=${encodeURIComponent(`Enquiry: ${item}`)}`} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary hover:underline">
                Enquire Now
                <ArrowUpRight className="size-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="mx-auto w-[min(1160px,94%)] pt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl text-black">Travel Gallery</h2>
          <span className="hidden items-center gap-1 rounded-full border border-foreground/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-black sm:inline-flex">
            <Star className="size-3.5 fill-current" />
            Destination moments
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <figure key={item} className="photo-tile reveal-up relative h-60 overflow-hidden rounded-[1.45rem]" style={{ animationDelay: `${index * 70}ms` }}>
              <Image src="/placeholder.jpg" alt={item} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/88 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-black">
                {item}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>


      <section id="contact" className="mx-auto grid w-[min(1160px,94%)] gap-5 pt-20 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="reveal-up rounded-[2rem] border border-border bg-card p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Travel Brief</p>
          <h3 className="mt-3 font-display text-4xl tracking-tight text-balance">Tell us your dates and travel style.</h3>
          <div className="mt-6 space-y-3 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <CalendarRange className="size-4 text-secondary" />
              First itinerary draft within 24 hours
            </p>
            <p className="flex items-center gap-2">
              <Wallet className="size-4 text-secondary" />
              Transparent cost structure before payment
            </p>
            <p className="flex items-center gap-2">
              <Trees className="size-4 text-secondary" />
              Flexible route refinement with local insights
            </p>
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-border bg-card/88 p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Scan QR Code to go to Visiting Card</p>
            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
              <Image src="/visit-card-qr.svg" alt="Visiting card QR code" width={140} height={140} className="h-36 w-36 rounded-xl border border-border bg-card p-2" />
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">New URL</p>
                <a href={visitCardUrl} target="_blank" rel="noreferrer" className="break-all text-sm font-semibold text-primary hover:underline">
                  {visitCardUrl}
                </a>
                <VisitingCardActions websiteUrl={visitCardUrl} />
              </div>
            </div>
          </div>
        </article>

        <article className="reveal-up rounded-[2rem] border border-secondary bg-secondary p-7 text-secondary-foreground sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/70">Enquire now</p>
          <h3 className="mt-3 font-display text-4xl tracking-tight text-balance">Send your request and we will map your trip.</h3>
          <div className="mt-6">
            <LeadCaptureForm />
          </div>
        </article>
      </section>

      <footer className="mx-auto flex w-[min(1160px,94%)] flex-col items-start justify-between gap-3 pt-12 text-xs uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center">
        <p>{companyName}</p>
        <p className="flex items-center gap-2">
          <span className="inline-flex size-1.5 rounded-full bg-secondary animate-pulse" />
          Thailand destination specialist
        </p>
      </footer>
    </main>
  )
}
