import styles from './css/service-detail.module.css';
import Link from 'next/link';
import { Accordion, Hero, Photo, Section } from './ui';
import { workforceContent } from './workforce-content';

const offerings = [
  ['HR Payroll', 'Bring HR records and payroll administration together. We help organize employee information, attendance, benefits, and compensation so each payroll cycle starts with accurate inputs.', [
    'Automate salary processing and payroll calculations',
    'Manage attendance, leave, and employee records',
    'Coordinate statutory deductions and compliance',
    'Integrate with HR and accounting systems',
    'Keep payroll reports and employee data accessible to authorized teams',
  ]],
  ['Payroll Management', 'From collecting payroll inputs to issuing payslips, we coordinate the steps that keep salary processing accurate, consistent, and on time.', [
    'Calculate salaries, deductions, and reimbursements',
    'Verify payroll data and review discrepancies',
    'Generate payslips and maintain organized records',
    'Coordinate salary disbursement and statutory reporting',
  ]],
];

const benefits = [
  ['Compliance Assurance', 'Keep payroll processes aligned with applicable requirements.'],
  ['Time & Cost Savings', 'Reduce manual work and free up your HR team for other tasks.'],
  ['Accuracy & Consistency', 'Review calculations and inputs before employees are paid.'],
  ['Expert Support', 'Get help with recurring payroll activities and questions.'],
  ['Scalable Solutions', 'Adapt payroll support as your business and workforce grow.'],
  ['Data Security', 'Protect sensitive employee records with controlled access and careful handling.'],
];

export default function PayrollOverview() {
  const { sections, faq } = workforceContent['payroll-management'];
  return <>
    <Hero title="Streamlined Payroll Solutions" image="payroll-services" sub="Simplify your payroll process, ensure compliance, and focus on growing your business with our comprehensive HR payroll services.">
      <Link href="/contact/" className="button">Get Started Today</Link>
    </Hero>

    <Section>
      <div className="mx-auto max-w-7xl">
        <h2 className="h2">Our HR Payroll Services</h2>
        <p className="mt-3 text-soft">Payroll support that simplifies your operations and keeps each cycle organized.</p>
        {offerings.map(([title, description, points], index) => (
          <section key={title} className={styles.payrollRow}>
            <Photo name={'payroll-services-section-'+(index+1)} alt="" className={'aspect-video w-full object-cover '+(index ? 'md:order-first' : 'md:order-last')}/>
            <div>
              <h3 className="text-3xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-soft marker:text-gold">
                {points.map(point => <li key={point}>{point}</li>)}
              </ul>
              {index === 1 && <Link href="/services/payroll-management/" className="mt-5 inline-block py-2 text-gold underline underline-offset-4">Explore Payroll Management</Link>}
            </div>
          </section>
        ))}
      </div>
    </Section>

    <Section>
      <div className="story-panel mx-auto max-w-7xl rounded-2xl p-6 sm:p-9">
        <h2 className="h2 mb-6">How We Manage Payroll</h2>
        <Accordion items={sections.map(([title, description, points]) => [title, <>
          <p>{description}</p>
          {points && <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-gold">{points.map(point => <li key={point}>{point}</li>)}</ul>}
        </>])}/>
        <h2 className="h2 mt-9 mb-6">Frequently Asked Questions</h2>
        <Accordion items={faq}/>
      </div>
    </Section>

    <Section>
      <div className="mx-auto max-w-7xl">
        <div className={styles.payrollRow}>
          <Photo name="payroll-services-section-3" alt="" className="aspect-video w-full object-cover"/>
          <div>
            <h2 className="h2">Benefits of Our Payroll Services</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {benefits.map(([title, description]) => <div key={title}>
                <dt className="font-semibold text-aqua">{title}</dt>
                <dd className="text-soft">{description}</dd>
              </div>)}
            </dl>
          </div>
        </div>
        <div className={styles.payrollRow}>
          <Photo name="payroll-services-section-4" alt="" className="aspect-video w-full object-cover md:order-last"/>
          <div>
            <h2 className="h2">Why Choose Our Payroll Services?</h2>
            <h3 className="mt-5 text-2xl font-semibold text-aqua">For HR Payroll</h3>
            <p className="mt-2 text-soft">Connect HR records, attendance, benefits, and payroll calculations so your team can work from consistent information.</p>
            <h3 className="mt-5 text-2xl font-semibold text-aqua">For Payroll Management</h3>
            <p className="mt-2 text-soft">Use a structured process for salary calculations, statutory deductions, approvals, and timely payments.</p>
          </div>
        </div>
      </div>
    </Section>

    <Section>
      <div className="glass mx-auto max-w-7xl p-8 text-center sm:p-12">
        <h2 className="h2">Ready to simplify your payroll processes?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-soft">Focus on growing your business while we handle payroll management and compliance.</p>
        <Link href="/contact/" className="button mt-6">Get a Free Consultation</Link>
      </div>
    </Section>
  </>;
}
