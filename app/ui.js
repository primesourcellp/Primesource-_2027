import Header from './header';
import Link from 'next/link';
import { CodeBracketIcon as Code2, UsersIcon as Users, WalletIcon as WalletCards, PlusIcon as Plus } from '@heroicons/react/24/outline';
import { nav, serviceLabels } from './content';

export function Photo({name, alt, className='', priority=false}) {
  return <img src={'/images/'+name+'.webp'} alt={alt} width={1440} height={1080} fetchPriority={priority ? 'high' : undefined} className={className}/>;
}
export function Footer(){
 return <footer className="site-glass border-t border-aqua/20"><div className="shell grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-4">
 <div><Link href="/" className="inline-block px-3 py-1.5"><img src="/images/logo.webp" width={112} height={49} alt="PrimeSource" /></Link><p className="footer-tagline mt-4 text-white"><strong>Driven by our proactive mindset and purposeful actions, we consistently turn vision into impact.</strong></p></div>
 <div><h2 className="mb-4 font-bold text-aqua">Contact Us</h2><address className="grid gap-3 text-sm not-italic text-soft"><span>Registered Address<br/>10/91/K6, Nehru Nagar, Surandai Road, Pavoorchatram, Tenkasi District 627806</span><span>Office Location<br/>Block L, Embassy TechVillage, Outer Ring Rd, Bellandur, Bengaluru 560103</span><a href="mailto:connect@primesourcellp.com" className="flex min-h-11 items-center lg:min-h-0">connect@primesourcellp.com</a><a href="tel:+919150280269" className="flex min-h-11 items-center lg:min-h-0">+91 91502 80269</a></address></div>
 <div><h2 className="mb-4 font-bold text-aqua">Useful Links</h2><div className="grid gap-2 text-sm text-soft">{nav.map(([label,path])=><Link key={path} href={path} className="flex min-h-11 items-center hover:text-gold lg:min-h-0">{label}</Link>)}</div></div>
 <div><h2 className="mb-4 font-bold text-aqua">Our Services</h2><div className="grid gap-2 text-sm text-soft">{Object.entries(serviceLabels).map(([key,label])=><Link key={key} href={'/services/'+key+'/'} className="flex min-h-11 items-center hover:text-gold lg:min-h-0">{label}</Link>)}</div></div></div>
 <div className="shell border-t border-aqua/15 py-5 text-xs text-soft">© 2026 PrimeSource Consulting LLP. All rights reserved.</div></footer>;
}
export function Frame({active,children}){return <><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:p-3">Skip to main content</a><Header active={active}/><main id="main">{children}</main><Footer/></>;}
export function Hero({title,sub,image,label,children,parallax=false}){
 return <section className={'hero-stage relative isolate overflow-hidden border-b border-aqua/20'+(parallax?' hero-parallax':'')}>
 {image&&<div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
 <img src={'/images/'+image+'.webp'} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover object-center"/>
 <div className="hero-overlay absolute inset-0"/>
 </div>}
 <div className="shell flex min-h-[440px] flex-col justify-center py-14 lg:min-h-[600px] lg:py-20">
 {label&&<p className="mb-5 text-sm font-bold tracking-[.15em] text-gold uppercase">{label}</p>}
 <h1 className="max-w-[22ch] text-balance text-5xl leading-[.98] font-semibold tracking-normal sm:text-6xl xl:text-7xl">{title}</h1>
 {sub&&<p className="mt-6 max-w-xl text-xl leading-8 text-[#e0f3f2]">{sub}</p>}
 {children&&<div className="mt-7 flex flex-wrap gap-3">{children}</div>}
 </div></section>;
}
export function Section({children,className=''}){return <section className={'shell scroll-reveal py-10 lg:py-15 '+className}>{children}</section>;}
export function Accordion({items}){return <div className="grid gap-2">{items.map(([title,detail],i)=><details key={title+i} className="glass group px-4 py-3"><summary className="flex min-h-11 list-none items-center justify-between gap-4 font-semibold">{title}<Plus className="size-4 shrink-0 text-gold group-open:rotate-45" aria-hidden="true"/></summary><div className="pt-3 leading-7 text-soft">{detail}</div></details>)}</div>;}
export const core=[['Software Development','Custom software solutions tailored to your business needs.','software','website-development',Code2],['HR Consulting','Strategic HR solutions to build and manage high-performing teams.','hr','hr-consulting',Users],['Payroll Management','Reliable and compliant payroll services for your business.','payroll','payroll-management',WalletCards]];
export function ServiceCards() {
 return <div className="grid gap-5 md:grid-cols-3">
   {core.map(([title, copy, image, slug, Icon]) => (
     <Link key={slug} href={'/services/'+slug+'/'} className="glass group flex flex-col overflow-hidden hover:border-gold">
       <div className="relative isolate flex aspect-[16/9] items-end overflow-hidden p-5">
         <Photo name={image} alt="" className="absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"/>
         <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 to-transparent"/>
         <h3 className="flex items-center gap-2 text-2xl font-bold"><Icon className="size-5 shrink-0 text-gold" aria-hidden="true"/>{title}</h3>
       </div>
       <div className="flex flex-1 flex-col gap-4 p-5">
         <p className="text-soft">{copy}</p>
         <span className="mt-auto self-start border-b border-gold pb-1 font-semibold text-gold">View Service</span>
       </div>
     </Link>
   ))}
 </div>;
}
export function ContactCTA(){return <div className="glass p-8 text-center sm:p-12"><h2 className="h2">Ready to Transform Your Business?</h2><Link href="/contact/" className="button mt-6">Get in Touch</Link></div>;}
