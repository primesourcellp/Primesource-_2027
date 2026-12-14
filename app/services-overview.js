import Link from 'next/link';
import { CodeBracketIcon as Code2, GlobeAltIcon as Globe, DevicePhoneMobileIcon as Smartphone, UsersIcon as Users, WalletIcon as WalletCards } from '@heroicons/react/24/outline';
import { ContactCTA, Hero, Photo, Section } from './ui';

const categories = [
  ['website', 'Website Development', Globe],
  ['web-apps', 'Web Applications', Code2],
  ['mobile', 'Mobile Applications', Smartphone],
  ['hr', 'HR & Staffing', Users],
  ['payroll', 'Payroll', WalletCards],
];

const capabilities = [
  ['Custom Website Development', 'Build a website around your brand, content, and business goals.'],
  ['E-Commerce Development', 'Create a storefront with product browsing, checkout, and order management.'],
  ['Web Applications and Advanced Solutions', 'Digitize workflows and connect the systems your teams already use.'],
  ['Mobile Responsive Design', 'Give visitors a consistent experience across phones, tablets, and desktops.'],
  ['Website Maintenance and Support', 'Keep your website current with updates, issue resolution, and ongoing support.'],
  ['Performance Optimization', 'Improve loading times and responsiveness across devices.'],
];

const webProcess = ['Discovery and requirements', 'Design and development', 'Testing and deployment', 'Maintenance and support'];

function CapabilityCards({ items }) {
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(([title, description, route]) => <li key={title} className="glass flex flex-col p-5">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="mt-2 leading-6 text-soft">{description}</p>
      {route && <Link href={'/services/'+route+'/'} className="mt-auto self-start py-3 font-semibold text-gold underline underline-offset-4">Explore {title}</Link>}
    </li>)}
  </ul>;
}

export default function ServicesOverview() {
  return <>
    <Hero title="Our Digital Solutions" sub="From website and app development to HR, staffing, and payroll, find services that support the way your business works." image="software">
      <a className="button" href="#service-directory">Explore Services</a>
      <Link className="rounded-lg border border-aqua/35 px-5 py-2.5 text-lg font-semibold hover:border-gold" href="/contact/">Get Started</Link>
    </Hero>

    <Section>
      <nav id="service-directory" aria-label="Service categories" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map(([id, label, Icon]) => <a key={id} href={'#'+id} className="glass flex min-h-14 items-center gap-3 p-4 font-semibold hover:border-gold hover:text-gold">
          <Icon aria-hidden="true" className="size-5 shrink-0 text-gold"/>{label}
        </a>)}
      </nav>
    </Section>

    <Section>
      <div className="mb-7 max-w-3xl">
        <h2 id="website" className="h2">Website Development</h2>
        <p className="mt-3 text-2xl text-aqua">Building Digital Experiences That Inspire</p>
        <p className="mt-3 text-soft">Create a website that is easy to use, works across devices, and can grow with your business.</p>
        <Link href="/services/website-development/" className="button mt-5">Explore Website Development</Link>
      </div>
      <CapabilityCards items={capabilities.map(([title, description]) => [title, description, title === 'E-Commerce Development' ? 'e-commerce-development' : undefined])}/>
    </Section>

    <Section>
      <div className="story-panel grid items-center gap-7 overflow-hidden rounded-3xl p-5 sm:p-8 lg:grid-cols-2">
        <div>
          <h2 id="web-apps" className="h2">Web Application Development Services</h2>
          <p className="mt-4 text-soft">Build scalable web applications that connect teams, automate workflows, and make business information easier to access.</p>
          <h3 className="mt-6 text-2xl font-semibold">Our Web App Development Process</h3>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {webProcess.map(step => <li key={step} className="rounded-lg border border-aqua/20 px-3 py-2 text-soft">{step}</li>)}
          </ol>
          <h3 className="mt-6 text-2xl font-semibold">Technology Stack We Use</h3>
          <p className="mt-2 text-soft">Frontend, backend, databases, and cloud infrastructure selected for each project.</p>
          <Link href="/services/web-application/" className="button mt-5">Explore Web Applications</Link>
        </div>
        <Photo name="software" alt="Developer working on a web application" className="aspect-[16/10] w-full rounded-2xl object-cover"/>
      </div>
    </Section>

    <Section>
      <h2 id="mobile" className="h2">Mobile Application Development</h2>
      <p className="mt-3 mb-6 max-w-3xl text-soft">Reach customers on their devices with native iOS and Android apps or a cross-platform solution.</p>
      <CapabilityCards items={[
        ['iOS App Development', 'Build an app designed for the Apple ecosystem.'],
        ['Android App Development', 'Design for a range of Android screen sizes and devices.'],
        ['Cross-Platform Development', 'Use a shared codebase where it fits your product and platform needs.'],
      ]}/>
      <Link href="/services/mobile-application/" className="button mt-6">Explore Mobile App Development</Link>
    </Section>

    <Section>
      <div className="glass p-5 sm:p-8">
        <h2 className="h2">Our Complete Service</h2>
        <h3 id="hr" className="mt-6 mb-4 text-3xl font-semibold">HR Consulting Services</h3>
        <CapabilityCards items={[
          ['Direct Recruitment', 'Find candidates for permanent roles based on your hiring requirements.', 'hr-consulting'],
          ['Staffing Services', 'Fill IT and non-IT roles through staffing support.', 'staffing'],
          ['Contract Staffing', 'Bring in specialists for project-based work or to extend your in-house team.', 'it-staff-augmentation'],
        ]}/>
        <h3 id="payroll" className="mt-8 mb-4 text-3xl font-semibold">Payroll Services</h3>
        <p className="max-w-3xl text-soft">Get support with salary processing, payroll records, and day-to-day administration.</p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link href="/services/payroll-management/" className="button">Explore HR Payroll Management</Link>
          <Link href="/services/payroll-services/" className="self-center py-2 text-gold underline underline-offset-4">View Payroll Services</Link>
        </div>
      </div>
    </Section>

    <Section><ContactCTA/></Section>
  </>;
}
