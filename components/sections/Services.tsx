import {
  TiltCard,
  TiltCardTag,
  TiltCardHeading,
  TiltCardBody,
} from "@/components/ui/tilt-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function Services() {
  return (
    <section
      id="services"
      className="flex min-h-screen scroll-mt-24 flex-col items-center justify-center px-6 py-24"
    >
      <SectionHeading eyebrow="What we do" title="Less busywork, more business." className="mb-5" />
      <p className="mb-16 max-w-[560px] text-center text-[15px] leading-[1.6] text-white/55">
        We start with a fixed-scope review of your tools and manual work,
        so we know what&apos;s worth building. Then we stay with you after
        the build.
      </p>

      <div className="grid w-full max-w-5xl gap-6 md:grid-cols-2">
        <TiltCard className="flex flex-col">
          <TiltCardTag>Operations software</TiltCardTag>
          <TiltCardHeading>Built around how you work.</TiltCardHeading>
          <TiltCardBody className="mb-8 max-w-none">
            Retyping the same details, chasing updates, juggling tools that
            don&apos;t talk to each other. We find where the time goes and
            build software that gives it back.
          </TiltCardBody>
          <Button asChild variant="ghost" className="mt-auto self-start">
            <a href="#contact">Talk to us</a>
          </Button>
        </TiltCard>

        <TiltCard className="flex flex-col">
          <TiltCardTag>Websites</TiltCardTag>
          <TiltCardHeading>A site that actually works for you.</TiltCardHeading>
          <TiltCardBody className="mb-8 max-w-none">
            Fast, mobile-first websites built custom, not templated. Get
            live and credible, or add motion, depth, and a look your
            competitors don&apos;t have.
          </TiltCardBody>
          <Button asChild variant="ghost" className="mt-auto self-start">
            <a href="#contact">Let&apos;s talk</a>
          </Button>
        </TiltCard>
      </div>
    </section>
  );
}
