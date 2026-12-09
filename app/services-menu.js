'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronDownIcon as ChevronDown, CodeBracketIcon as Code2, UsersIcon as Users, WalletIcon as WalletCards } from '@heroicons/react/24/outline';
import { serviceLabels } from './content';

const groups = [
  ['Software Development', Code2, ['website-development', 'web-application', 'mobile-application', 'e-commerce-development']],
  ['Staffing & HR', Users, ['staffing', 'it-staff-augmentation', 'hr-consulting']],
  ['Payroll', WalletCards, ['payroll-services', 'payroll-management']],
];

export default function ServicesMenu({ active }) {
  const menu = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    function dismiss(event) {
      if (menu.current && !menu.current.contains(event.target)) menu.current.open = false;
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !menu.current.open) return;
    event.preventDefault();
    event.stopPropagation();
    menu.current.open = false;
    trigger.current.focus();
  }

  function closeMenu() {
    menu.current.open = false;
  }

  return (
    <details ref={menu} onKeyDown={closeOnEscape} className="group lg:relative">
      <summary ref={trigger} className={'flex min-h-11 cursor-pointer list-none items-center justify-between gap-1 rounded-md px-3 hover:text-gold lg:min-h-0 lg:rounded-none lg:border-b-2 lg:px-0 lg:pb-1 '+(active ? 'border-gold text-gold' : 'border-transparent')}>
        Services <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180"/>
      </summary>
      <div className="desktop-service-menu whitespace-normal border-l border-aqua/35 p-3 lg:absolute lg:-right-52 lg:top-full lg:mt-3 lg:max-h-[min(65dvh,32rem)] lg:w-[min(44rem,90vw)] lg:overflow-y-auto lg:rounded-2xl lg:border lg:p-5 lg:shadow-2xl lg:shadow-black/40">
        <div className="grid gap-4 sm:grid-cols-3">
          {groups.map(([label, Icon, keys]) => (
            <div key={label}>
              <p className="mb-1 flex items-center gap-2 px-2 font-bold text-aqua"><Icon aria-hidden="true" className="size-4"/>{label}</p>
              <ul>{keys.map(key => (
                <li key={key}>
                  <Link href={'/services/'+key+'/'} onClick={closeMenu} className="flex min-h-11 items-center rounded-md px-2 py-2 text-base leading-tight lg:min-h-0 hover:bg-aqua/10 hover:text-gold">{serviceLabels[key]}</Link>
                </li>
              ))}</ul>
            </div>
          ))}
        </div>
        <Link href="/services/" onClick={closeMenu} className="mt-4 block rounded-lg border border-aqua/25 px-3 py-2 text-center text-base font-semibold text-gold hover:bg-aqua/10">View all services</Link>
      </div>
    </details>
  );
}
