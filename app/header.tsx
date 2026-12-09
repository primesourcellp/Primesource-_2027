'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import styles from './css/header.module.css';
import Link from 'next/link';
import { Bars3Icon as Menu, XMarkIcon as X } from '@heroicons/react/24/outline';
import { nav } from './content';
import ServicesMenu from './services-menu';

export default function Header({ active }: { active?: string }) {
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;

    const desktop = window.matchMedia('(min-width: 64rem)');
    function dismissOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    }
    function dismissOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setExpanded(false);
    }

    document.addEventListener('pointerdown', dismissOutside);
    desktop.addEventListener('change', dismissOnDesktop);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      desktop.removeEventListener('change', dismissOnDesktop);
    };
  }, [expanded]);

  function handleEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || !expanded) return;
    setExpanded(false);
    toggle.current?.focus();
  }

  function handleNavigation(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest('a[href]')) setExpanded(false);
  }

  return (
    <header ref={header} onKeyDown={handleEscape} className={'site-glass ' + styles.header}>
      <div className="shell flex items-center justify-between gap-4 py-3">
        <Link href="/" onClick={() => setExpanded(false)} aria-label="PrimeSource home" className="shrink-0 px-3 py-1.5">
          <img src="/images/logo.webp" width={112} height={49} alt="PrimeSource" />
        </Link>
        <button ref={toggle} type="button" aria-label={expanded ? 'Close menu' : 'Open menu'} aria-expanded={expanded}
          aria-controls="main-navigation" onClick={() => setExpanded(!expanded)}
          className="grid size-11 shrink-0 place-items-center rounded-lg border border-aqua/35 text-white hover:text-gold lg:hidden">
          {expanded ? <X width={24} height={24} aria-hidden="true" /> : <Menu width={24} height={24} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" onClick={handleNavigation}
          className={(expanded ? 'flex ' : 'hidden ') + 'absolute inset-x-0 top-full max-h-[calc(100dvh-5.5rem)] flex-col overflow-y-auto overscroll-contain border-b border-aqua/25 bg-ink px-4 py-3 text-lg font-semibold lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-7 lg:overflow-visible lg:border-0 lg:bg-transparent lg:px-1 lg:py-2 lg:whitespace-nowrap'}>
          {nav.map(([label, path]) => label === 'Services'
            ? <ServicesMenu key={path} active={active === label} />
            : <Link key={path} href={path} aria-current={active === label ? 'page' : undefined}
                className={'flex min-h-11 items-center rounded-md px-3 lg:min-h-0 lg:rounded-none lg:border-b-2 lg:px-0 lg:pb-1 ' +
                  (active === label ? 'border-gold text-gold' : 'border-transparent hover:text-gold')}>{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
