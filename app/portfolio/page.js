import { Frame } from '../ui';

export const metadata = {
  title: 'Portfolio'
};

const projects = [
  {
    name: 'Galent Bioscience',
    category: 'Life Sciences',
    url: 'https://galentbioscience.com',
    image: '/images/port-gelant.png',
    description:
      'Corporate website focused on bioscience solutions, company capabilities and digital presence.'
  },
  {
    name: 'Voxel Haus Consultancy',
    category: 'Real Estate',
    url: 'https://voxelhausconsultancy.com',
    image: '/images/port-voxelhaus.png',
    description:
      'Real estate marketing website showcasing floor plans, virtual staging and photo editing services.'
  },
  {
    name: 'JKB Power Edge Academy',
    category: 'Education',
    url: 'https://jkbacademy.com',
    image: '/images/port-jkb.png',
    description:
      'Online learning platform with technology, business and professional certification programs.'
    
},
{
  name: 'Intellects',
  category: 'Technology & AI Solutions',
  url: 'https://intellectsllc.com/',
  image: '/images/port-intellects.png',
  description:
    'Technology and AI solutions platform delivering software engineering, cloud services, cybersecurity, language intelligence, and mission support capabilities.'
}
];

export default function PortfolioPage() {
  return (
    <Frame active="Portfolio">
      <section className="shell py-24">
        <div className="max-w-4xl">
          <p className="text-gold font-semibold uppercase tracking-widest mb-3">
            Our Portfolio
          </p>

          <h1 className="h1 mb-6">
            Websites we have successfully delivered
          </h1>

          <p className="text-soft text-lg mb-12">
            Explore some of the digital experiences designed and developed
            by PrimeSource Consulting LLP.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {projects.map((project) => (
            <div
              key={project.name}
              className="glass rounded-3xl p-8 border border-aqua/20 hover:border-gold transition"
            >
              <img
                src={project.image}
                alt={`${project.name} logo`}
                loading="lazy"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  borderRadius: '1rem',
                  marginBottom: '1.5rem'
                }}
              />

              <span className="text-aqua text-sm uppercase">
                {project.category}
              </span>

              <h2 className="text-2xl font-bold mt-3 mb-4">
                {project.name}
              </h2>

              <p className="text-soft mb-6">
                {project.description}
              </p>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="button"
              >
                Visit Website
              </a>
            </div>
          ))}

        </div>
      </section>
    </Frame>
  );
}