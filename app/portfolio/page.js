import { Frame } from '../ui';

const projects = [
  {
    title: 'Galent Bioscience',
    category: 'Life Sciences',
    website: 'https://galentbioscience.com',
    image: '/images/port-gelant1.png',
    description:
      'Corporate website focused on bioscience solutions and digital presence.'
  },
  {
    title: 'Voxel Haus Consultancy',
    category: 'Real Estate',
    website: 'https://voxelhausconsultancy.com',
    image: '/images/port-voxelhaus1.png',
    description:
      'Real estate marketing and visualization platform.'
  },
  {
    title: 'JKB Power Edge Academy',
    category: 'Education',
    website: 'https://jkbacademy.com',
    image: '/images/port-jkb1.png',
    description:
      'Online learning and certification platform.'
  },
  {
    title: 'Intellects LLC',
    category: 'Technology & AI Solutions',
    website: 'https://intellectsllc.com',
    image: '/images/port-intellects1.png',
    description:
      'AI, cloud, cybersecurity and technology solutions platform.'
  }
];

export default function PortfolioPage() {
  return (
    <Frame active="Portfolio">

      {/* LAYOUT STYLES */}

      <style>{`
        .pf-wrap {
          max-width: 1200px;
          margin: 0 auto;
        }

        .pf-grid {
          display: grid;
          gap: 32px;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .pf-image {
          width: 100%;
          aspect-ratio: 14 / 9;
          overflow: hidden;
        }

        .pf-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .pf-card:hover .pf-image img {
          transform: scale(1.05);
        }

        @media (max-width: 800px) {
          .pf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 560px) {
          .pf-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* HERO */}

      <section
        className="py-24"
        style={{
          background:
            'linear-gradient(180deg,#061221 0%,#081829 100%)'
        }}
      >
        <div className="shell pf-wrap">

          <span className="text-gold uppercase tracking-[5px] text-sm">
            Projects
          </span>

          <h1
            className="mt-5 text-6xl lg:text-7xl"
            style={{ fontWeight: 300 }}
          >
            Work Across Industries
            <br />
            and Digital Experiences
          </h1>

          <p className="mt-6 max-w-3xl text-soft text-lg leading-8">
            Explore websites and digital solutions designed
            and developed by PrimeSource Consulting LLP.
          </p>

        </div>
      </section>

      {/* PROJECT GRID */}

      <section
        className="py-20"
        style={{
          background: '#081829'
        }}
      >
        <div className="shell pf-wrap">

          <div className="pf-grid">

            {projects.map((project) => (
              <a
                key={project.title}
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  pf-card
                  overflow-hidden
                  rounded-[24px]
                  border
                  border-white/10
                  bg-[#0d1b2d]
                  flex
                  flex-col
                  h-full
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-[#d6ae5b]
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]
                "
              >

                {/* IMAGE */}

                <div className="pf-image">
                  <img
                    src={project.image}
                    alt={project.title}
                  />
                </div>

                {/* CONTENT */}

                <div className="p-6 flex flex-col flex-1">

                  <div className="flex items-center justify-between">

                    <span
                      className="uppercase text-[11px] tracking-[3px]"
                      style={{
                        color: '#4deeea'
                      }}
                    >
                      {project.category}
                    </span>

                    <span
                      className="px-3 py-1 rounded-full text-[10px]"
                      style={{
                        background: 'rgba(77,238,234,.12)',
                        color: '#4deeea'
                      }}
                    >
                      COMPLETED
                    </span>

                  </div>

                  <h2
                    className="mt-4 text-3xl"
                    style={{
                      fontWeight: 400
                    }}
                  >
                    {project.title}
                  </h2>

                  <p className="mt-4 text-soft leading-7 flex-1">
                    {project.description}
                  </p>

                  <div
                    className="mt-6 font-semibold"
                    style={{
                      color: '#d6ae5b'
                    }}
                  >
                    View Details →
                  </div>

                </div>

              </a>
            ))}

          </div>

        </div>
      </section>

    </Frame>
  );
}