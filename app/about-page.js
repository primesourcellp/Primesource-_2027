import Link from 'next/link';
import { about, aboutIntro } from './content';
import { Accordion, Photo, Section } from './ui';

const serviceRoutes = [
  ['website-development', 'web-application', 'mobile-application'],
  ['hr-consulting'],
  ['payroll-services'],
];

export default function AboutPage() {
  const [[differenceTitle, differenceCopy, strategyImage, strengths], ...services] = about;

  return <>
    <section className="shell grid items-center gap-8 border-b border-aqua/15 py-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-20">
      <div>
        <p className="mb-4 text-sm font-bold tracking-[.15em] text-gold uppercase">About Us</p>
        <h1 className="max-w-[20ch] text-balance text-5xl leading-none font-semibold xl:text-7xl">
          Your Trusted Web Development Partner Delivering Scalable Solutions, Driving Digital Growth.
        </h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-soft">{aboutIntro}</p>
        <a href="#core-services" className="button mt-7">Explore Our Services</a>
      </div>
      <Photo name="team" alt="PrimeSource technology team collaborating in a meeting room" priority className="aspect-[5/4] w-full rounded-3xl border border-aqua/20 object-cover"/>
    </section>

    <Section>
      <h2 id="core-services" className="h2 mb-7">Our Core Services</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {services.map(([title, copy, image, items], index) => {
          const routes = serviceRoutes[index];

          return <article key={title} className="glass flex flex-col overflow-hidden">
            <Photo name={image} alt="" className="aspect-[16/10] w-full object-cover"/>
            <div className="flex flex-1 flex-col p-5 xl:p-7">
              <h3 className="text-3xl font-semibold">{title}</h3>
              <p className="my-4 leading-relaxed text-soft">{copy}</p>
              <div className="mt-auto">
                <Accordion items={items.map((item, i) => [
                  item,
                  <Link className="inline-block py-2 text-aqua underline" href={'/services/'+(routes[i] ?? routes[0])+'/'}>
                    {index === 0 ? 'Explore '+item : 'Explore the service'}
                  </Link>,
                ])}/>
              </div>
            </div>
          </article>;
        })}
      </div>
    </Section>

    <Section>
      <div className="story-panel overflow-hidden rounded-3xl">
        <Photo name={strategyImage} alt="Colleagues discussing business strategy" className="aspect-[2.4/1] max-h-96 w-full object-cover"/>
        <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <h2 className="h2">{differenceTitle}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-soft">{differenceCopy}</p>
          </div>
          <Accordion items={strengths.map(strength => [
            strength, <Link className="inline-block py-2 text-aqua underline" href="/contact/">Talk to our team</Link>,
          ])}/>
        </div>
      </div>
    </Section>

    <Section>
      <div className="glass flex flex-col items-start justify-between gap-6 p-6 sm:p-9 lg:flex-row lg:items-center">
        <div>
          <h2 className="h2">Join Our Team</h2>
          <p className="mt-3 max-w-2xl text-soft">Join Primesource Consulting LLP and build a career that challenges you, supports you, and takes you further than you imagined.</p>
        </div>
        <Link href="/career/" className="button shrink-0">View Job Openings</Link>
      </div>
    </Section>
  </>;
}
