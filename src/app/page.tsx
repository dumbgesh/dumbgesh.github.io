import HeroCarousel from "@/components/hero/HeroCarousel";

function BlueTittleI() {
  return (
    <span
      aria-hidden="true"
      className="bg-[linear-gradient(to_bottom,#2878E8_0%,#2878E8_32%,#20252D_32%,#20252D_100%)] bg-clip-text text-transparent"
    >
      i
    </span>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-[calc(100dvh-3rem)] w-full bg-[#F5F4EF]">
      <section
        id="me"
        aria-label="Introduction"
        className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16 md:pt-20 pb-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] items-center gap-12 md:gap-10 lg:gap-16">
          {/* Left column: Introduction */}
          <div className="space-y-6 sm:space-y-8">
            <h1
              aria-label="hi, i'm durgesh."
              className="font-editorial text-[clamp(2.25rem,5.5vw,5.25rem)] font-normal leading-[1] tracking-[-0.025em] text-[#20252D] lowercase"
            >
              h<BlueTittleI />, <BlueTittleI />
              &apos;m <span className="italic">durgesh</span>
              <span className="text-[#2878E8]">.</span>
            </h1>

            <div className="max-w-md space-y-4 text-[15px] sm:text-base leading-relaxed text-[#20252D]/80">
              <p>
                I like building things, understanding how they work, and
                occasionally going down rabbit holes.
              </p>
              <p>
                Lately, that&apos;s been AI, machine learning and turning
                curious ideas into useful things.
              </p>
            </div>
          </div>

          {/* Right column: Stacked Image Carousel */}
          <div className="w-full">
            <HeroCarousel />
          </div>
        </div>
      </section>
    </main>
  );
}
