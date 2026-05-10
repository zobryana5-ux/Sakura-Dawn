import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-sakura.jpg";
import lantern from "@/assets/lantern-river.jpg";
import bamboo from "@/assets/bamboo.png";
import branch from "@/assets/branch.png";
import { Petals } from "@/components/Petals";
import { Enso } from "@/components/Enso";
import { Countdown } from "@/components/Countdown";
import { RsvpForm } from "@/components/RsvpForm";
import { SaveInvitation } from "@/components/SaveInvitation";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aiko & Hiroshi — One Thousand Petals, One Perfect Day" },
      {
        name: "description",
        content:
          "A wedding invitation under cherry blossoms at dawn. Aiko & Hiroshi joyfully invite you to their celebration in Kyoto.",
      },
      { property: "og:title", content: "Aiko & Hiroshi — A Wedding Beneath the Blossoms" },
      {
        property: "og:description",
        content: "One thousand petals, one perfect day. April 12, 2026 — Kyoto.",
      },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero },
    ],
  }),
});

const WEDDING_DATE = new Date("2026-10-12T17:00:00");

function Index() {
  return (
    <main className="relative bg-blush text-charcoal overflow-x-hidden">
      <SaveInvitation />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt="Cherry blossoms over a still pond at dawn with a wooden bridge"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* mist that clears */}
        <div className="absolute inset-0 bg-blush mist" aria-hidden />
        {/* falling petals */}
        <Petals count={28} />
        {/* gentle ripple on water */}
        <span
          className="absolute left-1/2 bottom-[18%] -translate-x-1/2 w-24 h-24 rounded-full border border-charcoal/20 ripple"
          aria-hidden
        />

        <div
          className="relative z-10 text-center px-6 max-w-3xl fade-up"
          style={{ animationDelay: "1.6s" }}
        >
          <h1 className="font-display italic font-light text-charcoal text-5xl md:text-7xl tracking-wide leading-tight">
            Aiko <span className="mx-3 text-blossom">&</span> Hiroshi
          </h1>
          <div className="mt-8 flex justify-center">
            <span className="ink-divider" />
          </div>

          <p className="font-display italic text-lg md:text-xl text-charcoal/80 leading-relaxed"></p>

          <div className="mt-16 max-w-md mx-auto">
            <p className="mt-6 font-bold text-2xl md:text-3xl text-gold">April 12, 2026 · Kyoto</p>
          </div>
        </div>

        {/* falling branch top */}
      </section>

      {/* SECTION 1 — Bamboo Path */}
      <section className="relative section-pad bg-sage text-ivory overflow-hidden">
        <img
          src={bamboo}
          alt=""
          aria-hidden
          className="absolute left-0 top-0 h-full w-auto opacity-90 sway pointer-events-none"
        />
        <img
          src={bamboo}
          alt=""
          aria-hidden
          className="absolute right-0 top-0 h-full w-auto opacity-90 sway-slow pointer-events-none"
          style={{ transform: "scaleX(-1)" }}
        />

        {/* Lantern at top */}
        <div className="relative z-10 flex justify-center">
          <span
            className="relative w-12 h-16 rounded-sm bg-amber/80 glow shadow-[0_0_50px_20px_rgba(212,131,58,0.4)]"
            aria-hidden
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center mt-16">
          <p className="label-caps text-ivory/60">The Story</p>
          <div className="mt-10 space-y-5 font-body text-ivory/90 text-lg leading-loose">
            <p>We met under quiet rain in Kyoto, beside a teahouse with paper walls.</p>
            <p>One season passed, then another. The blossoms came and went.</p>
            <p>Through every spring, we walked the same path together.</p>
            <p>And every year, we knew a little more — that we were home.</p>
          </div>
          <div className="mt-14 flex justify-center">
            <Enso size={72} />
          </div>
        </div>
      </section>

      {/* SECTION 2 — Lantern River */}
      <section
        className="relative section-pad text-ivory overflow-hidden"
        style={{ backgroundColor: "#0D1520" }}
      >
        <img
          src={lantern}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-river/60" aria-hidden />
        <Petals count={20} variant="drift" />

        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <p className="label-caps text-ivory/70">The Moment</p>

          <p className="mt-10 font-display italic text-2xl md:text-3xl text-ivory/95 leading-relaxed">
            "He lit a lantern and made a wish.
            <br />
            <span className="text-blossom">She was the answer.</span>"
          </p>

          <div className="mt-12 space-y-5 font-body text-ivory/85 text-base md:text-lg leading-loose">
            <p>On the night of the lantern festival, the river became a thousand small fires.</p>
            <p>He turned, his hand trembling, and asked her the only question that mattered.</p>
            <p>She said yes before he finished speaking.</p>
            <p>The lanterns drifted on, carrying their wish out to sea.</p>
          </div>

          <div className="mt-14 flex justify-center">
            <span className="ink-divider-light" />
          </div>

          <p className="mt-12 font-display italic text-base md:text-lg text-ivory/85">
            "They are a garment for you and you are a garment for them."
          </p>
          <p className="label-caps mt-3 text-ivory/55">— Surah Al-Baqarah 2:187</p>
        </div>
      </section>

      {/* SECTION 3 — Temple Gate / Invitation card */}
      <section className="relative section-pad bg-blush overflow-hidden">
        <Petals count={14} />
        <div className="relative z-10 max-w-xl mx-auto px-6">
          <div
            className="relative bg-ivory px-10 py-16 md:px-16 md:py-20 text-center"
            style={{
              borderRadius: "2px",
              boxShadow: "0 1px 0 rgba(0,0,0,0.04)",
              clipPath: "polygon(0 1%, 2% 0, 98% 1%, 100% 0, 100% 99%, 98% 100%, 2% 99%, 0 100%)",
            }}
          >
            <img
              src={branch}
              alt=""
              aria-hidden
              className="absolute -top-10 -left-10 w-64 opacity-90 pointer-events-none"
            />

            <div className="flex justify-center">
              <Enso size={56} />
            </div>
            <div className="mt-6 flex justify-center">
              <span className="ink-divider" />
            </div>

            <p className="mt-8 font-body text-charcoal/70 italic">Together with their families</p>
            <h2 className="mt-4 font-display italic text-4xl md:text-5xl text-charcoal leading-tight">
              Aiko Tanaka
              <br />
              <span className="text-blossom">&</span>
              <br />
              Hiroshi Nakamura
            </h2>
            <p className="mt-4 font-body text-charcoal/75">joyfully invite you to their wedding</p>

            <div className="mt-8 flex justify-center">
              <span className="ink-divider" />
            </div>

            <p className="mt-8 font-display text-2xl text-charcoal">Saturday, April 12, 2026</p>
            <p className="font-body text-charcoal/70 mt-1">Five o'clock in the evening</p>
            <p className="font-display text-xl text-charcoal mt-6">
              The Garden at Shinrin Pavilion
            </p>
            <p className="font-body text-charcoal/70">Kyoto, Japan</p>

            <div className="mt-8 flex justify-center">
              <span className="ink-divider" />
            </div>

            <p className="label-caps mt-6 text-charcoal/60">Ceremony · Dinner · Celebration</p>

            <div className="mt-10">
              <Countdown target={WEDDING_DATE} />
            </div>

            <a
              href="https://maps.google.com/?q=Kyoto"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-8 text-blossom font-body underline-offset-4 hover:underline"
            >
              View Location →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 4 — RSVP */}
      <section className="relative section-pad bg-sage text-ivory overflow-hidden">
        <img
          src={bamboo}
          alt=""
          aria-hidden
          className="absolute left-0 bottom-0 h-2/3 w-auto opacity-50 sway pointer-events-none"
        />
        <img
          src={bamboo}
          alt=""
          aria-hidden
          className="absolute right-0 bottom-0 h-2/3 w-auto opacity-50 sway-slow pointer-events-none"
          style={{ transform: "scaleX(-1)" }}
        />

        <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
          <p className="label-caps text-ivory/70">RSVP</p>
          <p className="mt-8 font-display italic text-2xl md:text-3xl text-ivory">
            "We have saved a blossom for you."
          </p>
          <div className="mt-12">
            <RsvpForm />
          </div>
        </div>
      </section>

      <footer className="bg-blush py-10 text-center">
        <p className="label-caps">
          Created By{" "}
          <a
            href="https://wa.link/izxj50"
            target="_blank"
            rel="noopener noreferrer"
            className=" hover:underline"
          >
            Bad Labs
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
