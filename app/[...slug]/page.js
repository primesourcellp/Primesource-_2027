import Link from 'next/link';
import {notFound} from 'next/navigation';
import {services,serviceLabels,articles} from '../content';
import AboutPage from '../about-page';
import ServicesOverview from '../services-overview';
import PayrollOverview from '../payroll-overview';
import DevelopmentService from '../development-service';
import {developmentContent} from '../development-content';
import {workforceContent} from '../workforce-content';
import {serviceDescriptions} from '../service-descriptions';
import {Frame,Hero,Section,Photo} from '../ui';
import {JobBoard,Reviews} from '../interactive';
import {Enquiry} from '../enquiry';

const pages={
  about:'About',
  services:'Services',
  career:'Career',
  blog:'Blog',
  portfolio:'Portfolio',
  testimonial:'Testimonial',
  contact:'Contact'
};

const paths=[
  ...Object.keys(pages).map(x=>[x]),
  ...Object.keys(services).map(x=>['services',x]),
  ...Object.keys(articles).map(x=>['blog',x])
];
export function generateStaticParams(){return paths.map(slug=>({slug}));}
export async function generateMetadata({params}){const {slug:[group,key]}=await params;return {title:group==='services'&&key?serviceLabels[key]:group==='blog'&&key?articles[key]?.[0]:pages[group]};}
function Service({serviceKey}){
 if (serviceKey === 'payroll-services') return <PayrollOverview/>;
 const [title, intro, , topics, faq] = services[serviceKey];
 const content = developmentContent[serviceKey] ?? workforceContent[serviceKey] ?? {
   title,
   intro,
   sections: topics.map(topic => [topic, serviceDescriptions[topic]]),
   faq: faq?.map(question => [question, <Link className="inline-block py-2 text-aqua underline" href="/contact/">Discuss this with our team</Link>]),
 };
 return <DevelopmentService label={serviceLabels[serviceKey]} image={serviceKey} content={content}/>;
}
function Blog({articleKey}){
 if(articleKey){const [title,copy,image]=articles[articleKey];return <><Hero label="Blog" title={title} image={image}/><Section><article className="glass mx-auto max-w-3xl p-8 text-lg leading-8 text-soft">{copy}<Link className="mt-5 block text-aqua underline" href="/blog/">Back to Blog</Link></article></Section></>;}
 return <><Hero title="Blog" image="strategy"/><Section><div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">{Object.entries(articles).map(([key,[title,copy,image]])=><Link key={key} href={'/blog/'+key+'/'} className="glass depth-card overflow-hidden hover:border-gold lg:first:row-span-2"><Photo name={image} alt="" className="aspect-[2.5/1] w-full object-cover"/><div className="p-6"><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 line-clamp-3 text-soft">{copy}</p></div></Link>)}</div></Section></>;
}
export default async function Page({params}){
 const {slug}=await params;
 const [group,key]=slug;
 if(!paths.some(path=>path.join('/')===slug.join('/')))notFound();
 let content;
 if(group==='about') content=<AboutPage/>;
 if(group==='services') content=key?<Service serviceKey={key}/>:<ServicesOverview/>;
 if(group==='career') content=<><Hero label="Join Our Team" title="Current Job Openings" image="team"/><Section><div className="grid items-start gap-7 xl:grid-cols-[.42fr_1.58fr]"><aside className="service-index rounded-2xl p-7 xl:sticky xl:top-28"><h2 className="text-xl font-bold">Find your next role</h2><p className="mt-3 text-soft">Search by job title or location, or filter by work arrangement.</p></aside><div><JobBoard/></div></div></Section></>;
 if(group==='blog') content=<Blog articleKey={key}/>;
 if(group==='testimonial') content=<><Hero title="What People Are Saying" sub="Hear from the clients we've partnered with and the professionals we've placed." image="hr"/><Section><div className="story-panel rounded-3xl p-4 sm:p-10"><Reviews/></div></Section></>;
 if(group==='contact') content=<><Hero title="Contact Us" image="strategy"/><Section><div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr]"><div className="service-index rounded-2xl p-8"><h2 className="h2">Let’s talk about your project</h2><p className="mt-5 text-soft">PrimeSource Consulting LLP</p><div className="mt-5 grid gap-3 text-aqua"><a className="block py-2" href="mailto:connect@primesourcellp.com">connect@primesourcellp.com</a><a className="block py-2" href="tel:+919150280269">+91 91502 80269</a></div></div><Enquiry/></div></Section></>;
 return <Frame active={pages[group]}>{content}</Frame>;
}
