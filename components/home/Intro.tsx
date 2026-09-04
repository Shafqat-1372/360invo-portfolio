import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const equation = ["Hardware", "Firmware", "Software", "Connectivity", "Intelligence"];

export default function Intro() {
  return (
    <section className="relative border-t border-line bg-abyss py-24 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
          <SectionHeading
            eyebrow="About 360.Invo"
            title="Engineering Where Hardware Meets Intelligence"
            description={
              <>
                360.Invo is a technology and product engineering company focused on
                developing intelligent, connected, and practical technology solutions.
                <br />
                <br />
                We combine hardware, firmware, software, connectivity, and artificial
                intelligence to transform concepts into functional products.
                <br />
                <br />
                From proof-of-concept development and prototyping to engineering and
                optimization, we help turn technical ideas into real-world solutions.
              </>
            }
          />

          <Reveal delay={0.1} className="flex items-center">
            <div className="w-full rounded-3xl border border-line-strong bg-navy-elevated p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-6">
                {equation.map((word, i) => (
                  <span key={word} className="flex items-center gap-4">
                    <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {word}
                    </span>
                    {i < equation.length - 1 && (
                      <span className="text-lg font-medium text-emerald-bright" aria-hidden="true">
                        +
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <div className="my-7 h-px w-full bg-line-strong" />
              <div className="flex items-center justify-center gap-4">
                <span className="text-lg font-medium text-emerald-bright" aria-hidden="true">
                  =
                </span>
                <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  Connected Products
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
