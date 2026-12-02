import { Container, Em, Heading, Lead } from "./Section";
import Wordmark from "@/components/Wordmark";
import LinkButton from "./Button";
import Reveal from "./Reveal";
import Dashboard from "./Dashboard";
import HeroArt from "./HeroArt";

export default function Hero() {
  return (
    <section
      id="content"
      tabIndex={-1}
      className="bg-canvas pb-20 pt-[152px] md:pb-28 md:pt-[184px]"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal immediate>
              <Heading as="h1" size="hero">
                <span className="block">Stablecoin payroll</span>
                <span className="block">
                  for{" "}
                  <span className="whitespace-nowrap">
                    <Em>privacy-first</Em>
                  </span>{" "}
                  teams.
                </span>
              </Heading>
            </Reveal>
            <Reveal immediate delay={0.1}>
              <Lead className="mt-8 max-w-[38ch]">
                Built for teams that treat pay as private. Fund a treasury in
                USDC, approve the run the agent prepares, and every contractor
                is paid in seconds. The amounts stay yours.
              </Lead>
            </Reveal>
            <Reveal
              immediate
              delay={0.18}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <LinkButton href="#waitlist" variant="mint" size="lg">
                Join the waitlist
              </LinkButton>
              <LinkButton href="#how-it-works" variant="outline" size="lg">
                See how it works
              </LinkButton>
            </Reveal>
          </div>
          <Reveal immediate delay={0.2} className="hidden lg:block">
            <HeroArt className="mx-auto w-full max-w-[560px]" />
          </Reveal>
        </div>
        <Reveal immediate delay={0.3} className="mt-16 md:mt-24">
          <div className="rounded-tile border border-line bg-subtle p-3 md:p-4">
            <div className="flex items-center justify-between px-3 pb-3 pt-1 md:px-4">
              <span className="text-[15px] font-medium text-ink">
                The product
              </span>
              <Wordmark className="text-[15px] font-semibold text-ink" />
            </div>
            <Dashboard />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
