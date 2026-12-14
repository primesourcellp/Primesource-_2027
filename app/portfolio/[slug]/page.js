
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Frame } from '../../ui';
import { projects } from '../projects';

/* =====================================
   PROJECT LOOKUP
===================================== */

function getProject(slug) {
  return projects.find(
    (project) => project.slug === slug
  );
}

/* =====================================
   STATIC ROUTES
===================================== */

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

/* =====================================
   METADATA
===================================== */

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  return {
    title: project
      ? `${project.title} | Portfolio`
      : 'Portfolio'
  };
}

/* =====================================
   MAIN PROJECT DETAIL PAGE
===================================== */

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const host = new URL(project.website).hostname.replace('www.', '');

  return (
    <Frame active="Portfolio">

      <style>{`

        /* MAIN THEME */

        .pd {
          --bg: #081829;
          --bg-alt: #0b1d31;
          --card: #0d1b2d;
          --border: rgba(255,255,255,0.10);
          --text: #ffffff;
          --muted: #94a3b8;
          --accent: #4deeea;
          --gold: #d6ae5b;

          color: var(--text);
          background: var(--bg);
          width: 100%;
        }

        .pd * {
          box-sizing: border-box;
        }

        .pd-wrap {
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .pd-section {
          padding: 75px 0;
          background: var(--bg);
        }

        .pd-section.alt {
          background: var(--bg-alt);
        }

        /* HEADINGS */

        .pd-label {
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 10px;
        }

        .pd-h2 {
          font-size: 28px;
          font-weight: 400;
          margin-bottom: 28px;
          color: #ffffff;
        }

        .pd-back {
          color: var(--muted);
          font-size: 14px;
          text-decoration: none;
          transition: color .3s ease;
        }

        .pd-back:hover {
          color: var(--gold);
        }

        /* PROJECT HEADER */

        .pd-top {
          display: grid;
          gap: 48px;
          align-items: start;
          grid-template-columns: minmax(0, 1.8fr) minmax(300px, 0.8fr);
          margin-top: 28px;
          }

        .pd-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .pd-tag {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(77,238,234,0.12);
          color: var(--accent);
        }

        .pd-title {
          font-size: 48px;
          font-weight: 300;
          margin: 18px 0 14px;
          line-height: 1.1;
          color: #ffffff;
        }

        .pd-short {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.8;
          max-width: 560px;
        }

        /* BUTTONS */

        .pd-actions {
          display: flex;
          gap: 12px;
          margin-top: 26px;
          flex-wrap: wrap;
        }

        .pd-btn {
          display: inline-block;
          padding: 12px 26px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          transition: all .3s ease;
        }

        .pd-btn.primary {
          background: var(--gold);
          color: #081829;
        }

        .pd-btn.primary:hover {
          background: #f0cc7b;
          transform: translateY(-2px);
        }

        .pd-btn.ghost {
          border: 1px solid var(--border);
          color: var(--text);
        }

        .pd-btn.ghost:hover {
          border-color: var(--gold);
          color: var(--gold);
        }

        /* PROJECT INFORMATION */

        .pd-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px;
          transition: all .3s ease;
        }

        .pd-card:hover {
          border-color: rgba(77,238,234,.35);
          transform: translateY(-3px);
        }

        .pd-card h3 {
          font-size: 17px;
          font-weight: 500;
          margin-bottom: 10px;
          color: #ffffff;
        }

        .pd-card p,
        .pd-card li {
          color: var(--muted);
          line-height: 1.8;
          font-size: 14px;
        }

        .pd-info-row {
          padding: 14px 0;
          border-top: 1px solid var(--border);
        }

        .pd-info-key {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 6px;
        }

        /* WEBSITE PREVIEW */

        .pd-browser {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 25px 60px rgba(0,0,0,.35);
          margin-top: 48px;
        }

        .pd-browser-bar {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border);
          background: #101f33;
        }

        .pd-dots {
          display: flex;
          gap: 6px;
        }

        .pd-dots span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: rgba(255,255,255,.25);
        }

        .pd-url {
          flex: 1;
          min-width: 0;
          font-size: 12px;
          color: var(--muted);
          background: rgba(255,255,255,.06);
          border-radius: 7px;
          padding: 7px 12px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .pd-open {
          font-size: 12px;
          color: var(--gold);
          white-space: nowrap;
          text-decoration: none;
        }

        .pd-open:hover {
          color: var(--accent);
        }

        .pd-browser-body {
          background: #ffffff;
        }

        .pd-browser-body img {
          display: block;
          width: 100%;
          height: auto;
        }

        .pd-browser-body.shot {
          max-height: 640px;
          overflow-y: auto;
        }

        .pd-live {
          display: block;
          width: 100%;
          height: 750px;
          border: 0;
          background: #ffffff;
        }

        .pd-note {
          margin-top: 12px;
          font-size: 13px;
          color: var(--muted);
        }

        .pd-note a {
          color: var(--gold);
          text-decoration: none;
        }

        /* CONTENT GRIDS */

        .pd-grid-2 {
          display: grid;
          gap: 18px;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .pd-grid-3 {
          display: grid;
          gap: 18px;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .pd-card ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 8px;
        }

        .pd-card li::before {
          content: '•';
          color: var(--accent);
          margin-right: 8px;
        }

        /* FEATURE ICON */

        .pd-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(77,238,234,.12);
          color: var(--accent);
          font-size: 16px;
        }

        /* CTA SECTION */

        .pd-cta {
          background: linear-gradient(
            135deg,
            #0f766e 0%,
            #134e5e 100%
          );
          padding: 65px 0;
        }

        .pd-cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }

        .pd-cta h2 {
          font-size: 34px;
          font-weight: 400;
          max-width: 420px;
          line-height: 1.3;
          color: #ffffff;
        }

        .pd-cta p {
          margin-top: 10px;
          color: rgba(255,255,255,.8);
          font-size: 14px;
        }

        .pd-cta .pd-btn.primary {
          background: #ffffff;
          color: #0f766e;
        }

        .pd-cta .pd-btn.primary:hover {
          background: #e5ffff;
        }

        .pd-cta .pd-btn.ghost {
          border-color: rgba(255,255,255,.6);
          color: #ffffff;
        }

        /* RESPONSIVE DESIGN */

        @media (max-width: 1050px) {
          .pd-top {
            grid-template-columns: 1fr;
          }

          .pd-grid-3 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pd-live {
            height: 520px;
          }
        }

        @media (max-width: 640px) {
          .pd-section {
            padding: 50px 0;
          }

          .pd-grid-2,
          .pd-grid-3 {
            grid-template-columns: 1fr;
          }

          .pd-title {
            font-size: 36px;
          }

          .pd-cta h2 {
            font-size: 28px;
          }

          .pd-browser-bar {
            gap: 8px;
          }

          .pd-open {
            font-size: 10px;
          }

          .pd-url {
            font-size: 10px;
          }

          .pd-wrap {
            padding: 0 18px;
          }
        }

      `}</style>

      <div className="pd">

        {/* PROJECT HEADER */}

        <section className="pd-section">

          <div className="pd-wrap">

            <Link
              href="/portfolio/"
              className="pd-back"
            >
              ← All projects
            </Link>

            <div className="pd-top">

              <div>

                <div className="pd-tags">

                  <span className="pd-tag">
                    {project.category}
                  </span>

                  <span className="pd-tag">
                    {project.projectType}
                  </span>

                </div>

                <h1 className="pd-title">
                  {project.title}
                </h1>

                <p className="pd-short">
                  {project.description}
                </p>

                <div className="pd-actions">

                  <Link
                    href="/contact/"
                    className="pd-btn primary"
                  >
                    Contact Us
                  </Link>

                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-btn ghost"
                  >
                    Visit project ↗
                  </a>

                </div>

              </div>

              {/* PROJECT INFORMATION */}

              <div className="pd-card">

                <h3>
                  Project information
                </h3>

                <div
                  className="pd-info-row"
                  style={{ marginTop: 16 }}
                >

                  <div className="pd-info-key">
                    Project type
                  </div>

                  <div>
                    {project.projectType}
                  </div>

                </div>

                <div className="pd-info-row">

                  <div className="pd-info-key">
                    Industry
                  </div>

                  <div>
                    {project.industry}
                  </div>

                </div>

                <div className="pd-info-row">

                  <div className="pd-info-key">
                    Project status
                  </div>

                  <div>
                    {project.status}
                  </div>

                </div>

              </div>

            </div>

            {/* WEBSITE PREVIEW */}

            <div className="pd-browser">

              <div className="pd-browser-bar">

                <div className="pd-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="pd-url">
                  {host}
                </div>

                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-open"
                >
                  Open in new tab ↗
                </a>

              </div>

              {project.preview === 'live' ? (

                <div className="pd-browser-body">

                  <iframe
                    src={project.livePreview || project.website}   // ← was: src={project.website}
                    title={`${project.title} website`}
                    className="pd-live"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  />

                </div>

              ) : (

                <div className="pd-browser-body shot">

                  <img
                    src={project.screenshot || project.image}
                    alt={`${project.title} website`}
                  />

                </div>

              )}

            </div>

            {project.preview === 'live' && (

              <p className="pd-note">
                Scroll inside the window to browse the full website.
                If it does not load,{' '}

                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  open it in a new tab
                </a>.
              </p>

            )}

          </div>

        </section>

        {/* PROJECT OVERVIEW */}

        <section className="pd-section alt">

          <div className="pd-wrap">

            <div className="pd-label">
              Overview
            </div>

            <h2 className="pd-h2">
              Project overview
            </h2>

            <div className="pd-grid-2">

              <div className="pd-card">

                <h3>
                  What the project is
                </h3>

                <p>
                  {project.overview.what}
                </p>

              </div>

              <div className="pd-card">

                <h3>
                  Business purpose
                </h3>

                <p>
                  {project.overview.purpose}
                </p>

              </div>

              <div className="pd-card">

                <h3>
                  Who it is for
                </h3>

                <p>
                  {project.overview.audience}
                </p>

              </div>

              <div className="pd-card">

                <h3>
                  Main objectives
                </h3>

                <ul>
                  {project.overview.objectives.map((item) => (
                    <li key={item}>
                      {item}
                    </li>
                  ))}
                </ul>

              </div>

            </div>

          </div>

        </section>

        {/* CHALLENGE AND SOLUTION */}

        <section className="pd-section">

          <div className="pd-wrap">

            <div className="pd-grid-2">

              <div className="pd-card">

                <div className="pd-label">
                  Before
                </div>

                <h3>
                  Challenge
                </h3>

                <p>
                  {project.challenge}
                </p>

              </div>

              <div className="pd-card">

                <div className="pd-label">
                  PrimeSource Consulting LLP
                </div>

                <h3>
                  Solution
                </h3>

                <p>
                  {project.solution}
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* KEY FEATURES */}

        <section className="pd-section alt">

          <div className="pd-wrap">

            <div className="pd-label">
              Product
            </div>

            <h2 className="pd-h2">
              Key features
            </h2>

            <div className="pd-grid-2">

              {project.features.map((feature) => (

                <div
                  className="pd-card"
                  key={feature.title}
                >

                  <div className="pd-icon">
                    ✓
                  </div>

                  <h3>
                    {feature.title}
                  </h3>

                  <p>
                    {feature.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* RESULTS AND BUSINESS VALUE */}

        <section className="pd-section">

          <div className="pd-wrap">

            <div className="pd-label">
              Outcome
            </div>

            <h2 className="pd-h2">
              Results and business value
            </h2>

            <div className="pd-grid-3">

              {project.results.map((result) => (

                <div
                  className="pd-card"
                  key={result}
                >

                  <p>
                    {result}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* CALL TO ACTION */}

        <section className="pd-cta">

          <div className="pd-wrap pd-cta-inner">

            <div>

              <h2>
                Have a similar project in mind?
              </h2>

              <p>
                Let’s build the right digital solution for your business.
              </p>

            </div>

            <div
              className="pd-actions"
              style={{ marginTop: 0 }}
            >

              <Link
                href="/contact/"
                className="pd-btn primary"
              >
                Start a Project
              </Link>

              <Link
                href="/contact/"
                className="pd-btn ghost"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </section>

      </div>

    </Frame>
  );
}
