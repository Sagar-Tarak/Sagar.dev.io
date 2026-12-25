import { moreProjects } from "@/data/experience";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { FloatingNav } from "./Nav";
import { Projects } from "./Projects";
import { ScrollMotion } from "./ScrollMotion";
import { SeaHero } from "./SeaHero";
import { Stack } from "./Stack";

const email = "sagartarak.dev@gmail.com";
const resume = "/Sagar-Tarak-Resume.pdf";

export default function Home() {
  return (
    <ScrollMotion>
      <FloatingNav />
      <main>
        <SeaHero resume={resume} />

        <section className="work tone-light bg-paper text-ink">
          <Projects />
          {/* Under water: carries on from the sea above and into the experience section */}
          <ul className="tone-dark shell grid gap-x-8 gap-y-12 bg-paper pt-16 text-ink sm:pt-28 md:grid-cols-2">
            {moreProjects.map((project) => (
              <li key={project.name}>
                <h3 className="text-2xl leading-tight tracking-[-0.025em]">{project.name}</h3>
                <p className="mt-1 max-w-[44ch] text-lg leading-normal text-muted-ink">
                  {project.text} {project.year}.
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="tone-dark bg-paper pt-28 text-ink sm:pt-44">
          <div className="shell pb-16 sm:pb-24">
            <h2 data-lines className="display max-w-[15ch]">
              From database schema to production UI.
            </h2>
            <p className="mt-10 max-w-[38ch] text-xl leading-normal text-muted-ink sm:text-2xl lg:ml-[calc((100%+2rem)/3)]">
              I care about good design and simple code. Away from work, I customize my Linux setup.
            </p>
          </div>
          <Experience />
        </section>

        <Stack />
      </main>

      <div className="tone-dark bg-paper">
        <Contact email={email} resume={resume} />
      </div>
    </ScrollMotion>
  );
}
