'use client';

import { useState } from 'react';
import { LuAperture as Aperture, LuBlocks as Blocks, LuCompass as Compass, LuHexagon as Hexagon, LuMountain as Mountain, LuWaves as Waves } from 'react-icons/lu';

const demoBrands = [
  ['Northline', Compass], ['Aster Works', Aperture], ['Forma Grid', Blocks],
  ['Tidal Labs', Waves], ['Summit Vale', Mountain], ['Kitepoint', Hexagon]
];

export default function ClientLogoStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="glass mt-7 overflow-hidden py-4" data-paused={paused}>
      <div className="logo-track flex">
        {[false, true].map(duplicate => (
          <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className={duplicate ? 'logo-copy logo-copy-duplicate' : 'logo-copy'}>
            {demoBrands.map(([name, Mark]) => (
              <li key={name} className="flex shrink-0 items-center justify-center gap-3 px-6 py-3 text-xl font-semibold text-aqua">
                <Mark className="size-7 shrink-0" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-4 px-4 text-sm text-soft">
        <span>Demo logos</span>
        <button type="button" onClick={() => setPaused(!paused)} className="min-h-11 rounded-md border border-aqua/25 px-4 hover:text-white motion-reduce:hidden">
          {paused ? 'Resume scrolling' : 'Pause scrolling'}
        </button>
      </div>
    </div>
  );
}
