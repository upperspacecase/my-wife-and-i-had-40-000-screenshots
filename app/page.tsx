import { DemoPlayer } from "@/components/DemoPlayer";
import { WaitlistForm } from "@/components/WaitlistForm";
import { LogoStrip } from "@/components/LogoStrip";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 0%, rgba(42,75,255,0.06), transparent 55%), radial-gradient(circle at 90% 10%, rgba(249,115,22,0.05), transparent 50%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-6 pt-14 sm:pt-20">
          <div className="max-w-3xl">
            <h1 className="font-sans text-[44px] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[64px] md:text-[78px]">
              My wife and I had 40,000 screenshots.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/65 sm:text-[19px]">
              We built one shared library that holds them all. For iPhone
              couples and new parents who use the Share Sheet as their save
              button — and can't find the crib, the recipe, or the model number
              a week later.
            </p>

            <div className="mt-9">
              <WaitlistForm />
              <p className="mt-3 text-[13px] text-ink/45">
                Open Photos. Search "crib." Count how many you can actually find.
              </p>
            </div>
          </div>

          <div className="relative mt-14 sm:mt-20">
            <div
              aria-hidden
              className="absolute -inset-x-6 -inset-y-8 -z-10 rounded-[28px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,11,12,0.04) 0%, rgba(11,11,12,0.0) 70%)",
              }}
            />
            <div
              className="relative overflow-hidden rounded-[20px] border border-ink/[0.08] bg-white shadow-[0_30px_80px_-30px_rgba(11,11,12,0.18)]"
              style={{ aspectRatio: "1280 / 800" }}
            >
              <DemoPlayer />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[20px]"
                style={{
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)",
                }}
              />
            </div>
            <p className="mt-4 text-center text-[13px] text-ink/45">
              One save. Either phone. Found later by what's written inside the image.
            </p>
          </div>
        </div>

        <div className="h-16 sm:h-24" />
      </section>

      <LogoStrip />
      <Footer />
    </main>
  );
}
