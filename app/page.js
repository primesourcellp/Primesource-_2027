import Link from 'next/link';
import { CodeBracketIcon as Code2, ShieldCheckIcon as ShieldCheck, CheckBadgeIcon as BadgeCheck } from '@heroicons/react/24/outline';
import { LuHandshake as Handshake, LuWorkflow as Workflow } from 'react-icons/lu';
import ClientLogoStrip from './client-logo-strip';
import { Frame, Hero, Photo, Section, ServiceCards } from './ui';
import { aboutIntro } from './content';
const reasons = [
  [Code2, 'Specialized IT Expertise', 'Our teams bring deep technical and domain knowledge across web development, software engineering, cloud, digital platforms, and more ensuring solutions tailored to your business needs.'],
  [ShieldCheck, 'Quality Over Volume', 'We focus on building robust, scalable, and secure solutions prioritizing clean architecture, performance, and reliability over quick, short-term fixes.'],
  [Handshake, 'Integrity-Led Partnerships', 'Built on trust and transparency, we work as an extension of your team, offering honest guidance, realistic timelines, and accountable delivery.'],
  [BadgeCheck, 'Proven Delivery Record', 'Businesses across sectors rely on Primesource for on time, high quality IT projects that drive measurable outcomes and long-term value.'],
  [Workflow, 'End-to-End Development Support', 'From requirements and architecture to development, testing, deployment, and maintenance, we manage the full lifecycle so you can stay focused on your core business.']
];
export default function Home(){
 return <Frame active="Home"><Hero title="We transform your ideas into high-performing IT solutions." image="hero" parallax><Link href="/services/" className="button">Explore Services</Link><Link href="/contact/" className="rounded-lg border border-aqua/35 px-5 py-2.5 text-lg font-semibold hover:border-gold">Contact Us</Link></Hero>
 <Section>
   <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
     <div>
       <h2 className="h2 border-l-4 border-gold pl-4">About Our Company</h2>
       <p className="mt-4 max-w-2xl leading-7 text-soft">{aboutIntro}</p>
       <p className="mt-5 text-xl font-semibold">Your Trusted Web Development Partner</p>
       <p className="mt-1 text-soft">Building Custom Websites, Driving Business Growth.</p>
       <Link href="/about/" className="button mt-6">About Us</Link>
     </div>
     <Photo name="team" alt="Colleagues collaborating in a meeting room" className="aspect-[16/10] w-full rounded-2xl border border-aqua/20 object-cover"/>
   </div>
 </Section>
 <Section>
   <div className="grid gap-7">
     <div>
       <h2 className="h2 border-l-4 border-gold pl-4">Why Choose Us</h2>
       <p className="mt-4 max-w-4xl leading-7 text-soft">At Primesource, we go beyond IT consulting we design, build, and deliver technology solutions that accelerate your business growth. With a strong presence across India, organizations trust us for our commitment to excellence, integrity, and results-driven IT development services.</p>
     </div>
     <ul className="grid gap-4 sm:grid-cols-2">
       {reasons.map(([Icon, title, description]) => (
         <li key={title} className="glass flex items-start gap-3 p-5 last:border-aqua/45 sm:last:col-span-2">
           <Icon className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true"/>
           <div><h3 className="text-xl font-semibold text-white">{title}</h3><p className="mt-1 leading-7 text-soft">{description}</p></div>
         </li>
       ))}
     </ul>
   </div>
 </Section>
 <Section><h2 className="h2 text-center">Our Services</h2><p className="mt-3 mb-8 text-center text-soft">Innovative and Technology-Driven Services for Your Business</p><ServiceCards/></Section>
 <Section><h2 className="h2 text-center">Trusted by Leading Companies</h2><ClientLogoStrip/></Section></Frame>;
}
