import styles from './css/service-detail.module.css';
import Link from 'next/link';
import { Accordion, ContactCTA, Hero, Photo, Section } from './ui';

export default function DevelopmentService({ label, image, content }) {
  const { title, intro, sections, faq, cta = 'Start Your Project Today' } = content;

  return <>
    <Hero label={label} title={title} sub={intro} image={image}>
      <Link href="/contact/" className="button">{cta}</Link>
    </Hero>

    <Section>
      <div className="mx-auto grid max-w-7xl gap-7">
        <div className="flex flex-col">
          {sections.map(([heading, copy, points], index) => (
            <section key={heading} aria-labelledby={'detail-'+index} className={styles.detailRow}>
              <div className={'relative aspect-video w-full overflow-hidden '+(index % 2 ? 'md:order-2' : '')}>
                <Photo name={image+'-section-'+(index+1)} alt="" className="absolute inset-0 size-full object-cover"/>
              </div>
              <div className="min-w-0">
                <h2 id={'detail-'+index} className="text-3xl font-semibold leading-tight sm:text-4xl">{heading}</h2>
                {copy && <p className="mt-4 max-w-[65ch] leading-relaxed text-soft">{copy}</p>}
                {points && <ul className="mt-4 list-disc space-y-1.5 pl-5 text-soft marker:text-gold">
                  {points.map(point => <li key={point}>{point}</li>)}
                </ul>}
              </div>
            </section>
          ))}
        </div>

        {faq?.length > 0 && <section className="story-panel rounded-2xl p-5 sm:p-7">
          <h2 id="questions" className="h2 mb-5">Frequently Asked Questions</h2>
          <Accordion items={faq}/>
        </section>}
        <ContactCTA/>
      </div>
    </Section>
  </>;
}
