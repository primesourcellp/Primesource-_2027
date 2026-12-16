'use client';

import { useState } from 'react';

const clientBrands = [
  {
    name: 'Galent Bioscience',
    logo: '/images/clients/galent-logo.png',
    website: 'https://www.galentbioscience.com/'
  },
  {
    name: 'Voxelhaus Consultancy',
    logo: '/images/clients/voxelhaus-logo.png',
    website: 'https://www.voxelhausconsultancy.com/'
  },
  {
    name: 'JKB Power Edge Academy',
    logo: '/images/clients/jkb-logo.png',
    website: 'https://www.jkbpoweredgeacademy.com/'
  },
  {
    name: 'Intellects',
    logo: '/images/clients/intellects-logo.png',
    website: 'https://intellectsllc.com/'
  }
];

export default function ClientLogoStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="glass mt-7 overflow-hidden py-4"
      data-paused={paused}
    >
      <div className="logo-track flex">

        {[false, true].map((duplicate) => (
          <ul
            key={String(duplicate)}
            aria-hidden={duplicate || undefined}
            className={
              duplicate
                ? 'logo-copy logo-copy-duplicate'
                : 'logo-copy'
            }
          >
            {clientBrands.map((client) => (
              <li
                key={client.name}
                className="flex shrink-0 items-center justify-center px-8 py-3"
              >
                <a
                  href={client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-4"
      >
         {/* COMPANY LOGO */}

         <img
           src={client.logo}
           alt=""
           style={{
             width: '180px',
             height: '70px',
             objectFit: 'contain'
           }}
          />

         {/* COMPANY NAME */}

         
            </a>
              </li>
            ))}
          </ul>
        ))}

      </div>

      <div className="mt-3 flex items-center justify-center gap-3">

        <span className="text-xs text-soft">
          Partner logos
        </span>

        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="min-h-11 rounded-lg border border-aqua/25 px-4 py-2 text-xs"
        >
          {paused ? 'Resume scrolling' : 'Pause scrolling'}
        </button>

      </div>
    </div>
  );
}