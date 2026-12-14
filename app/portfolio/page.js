import Link from 'next/link';
import { Frame } from '../ui';
import { projects } from './projects';

export const metadata = {
  title: 'Portfolio'
};

export default function PortfolioPage() {
  return (
    <Frame active="Portfolio">

      <style>{`

        .pf-wrap {
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .pf-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
          align-items: stretch;
        }

        .pf-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          min-width: 0;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.12);
          background: #0d1b2d;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        @media (hover: hover) {
          .pf-card:hover {
            transform: translateY(-6px);
            border-color: #d6ae5b;
            box-shadow: 0 20px 50px rgba(0,0,0,0.35);
          }
        }

        .pf-image {
          width: 100%;
          aspect-ratio: 14 / 9;
          overflow: hidden;
          flex-shrink: 0;
        }

        .pf-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        @media (hover: hover) {
          .pf-card:hover .pf-image img {
            transform: scale(1.04);
          }
        }

        .pf-content {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 26px;
        }

        .pf-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        .pf-category {
          color: #4deeea;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .pf-status {
          padding: 6px 12px;
          border-radius: 6px;
          background: rgba(77,238,234,0.12);
          color: #4deeea;
          font-size: 12px;
          text-transform: uppercase;
        }

        .pf-title {
          margin-top: 18px;
          font-size: clamp(24px, 2vw, 32px);
          font-weight: 400;
          line-height: 1.2;
          color: #ffffff;
        }

        .pf-description {
          margin-top: 16px;
          color: #94a3b8;
          line-height: 1.7;
          flex: 1;
        }

        .pf-link {
          margin-top: 28px;
          color: #d6ae5b;
          font-weight: 600;
        }

        /* Page hero + grid spacing (replaces py-20 / py-16, which are not in global.css) */
        .pf-hero {
          padding: 80px 0;
        }

        .pf-section {
          padding: 64px 0;
        }

        .pf-eyebrow {
          letter-spacing: 5px;
        }

        .pf-h1 {
          font-size: clamp(3rem, 8vw, 4.5rem);
          line-height: 1.05;
        }

        @media (max-width: 1050px) {
          .pf-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .pf-hero {
            padding: 48px 0;
          }

          .pf-section {
            padding: 40px 0;
          }

          .pf-wrap {
            padding: 0 18px;
          }

          .pf-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .pf-content {
            padding: 22px;
          }
        }

        /* Phones held sideways */
        @media (orientation: landscape) and (max-height: 500px) {
          .pf-hero {
            padding: 32px 0;
          }

          .pf-section {
            padding: 32px 0;
          }
        }

      `}</style>

      {/* HERO SECTION */}

      <section
        className="pf-hero"
        style={{
          background:
            'linear-gradient(180deg,#061221 0%,#081829 100%)'
        }}
      >
        <div className="pf-wrap">

          <span className="pf-eyebrow text-gold uppercase text-sm">
            Projects
          </span>

          <h1
            className="pf-h1 mt-5"
            style={{
              fontWeight: 300,
              maxWidth: '1000px'
            }}
          >
            Work Across Industries
            <br />
            and Digital Experiences
          </h1>

          <p className="mt-6 max-w-4xl text-soft text-lg leading-8">
            Explore websites and digital solutions designed
            and developed by PrimeSource Consulting LLP.
          </p>

        </div>
      </section>

      {/* PORTFOLIO GRID */}

      <section
        className="pf-section"
        style={{
          background: '#081829'
        }}
      >
        <div className="pf-wrap">

          <div className="pf-grid">

            {projects.map((project) => (

              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}/`}
                prefetch={false}
                className="pf-card"
              >

                {/* IMAGE */}

                <div className="pf-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />
                </div>

                {/* CONTENT */}

                <div className="pf-content">

                  <div className="pf-meta">

                    <span className="pf-category">
                      {project.category}
                    </span>

                    <span className="pf-status">
                      {project.status}
                    </span>

                  </div>

                  <h2 className="pf-title">
                    {project.title}
                  </h2>

                  <p className="pf-description">
                    {project.description}
                  </p>

                  <div className="pf-link">
                    View Details →
                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>
      </section>

    </Frame>
  );
}