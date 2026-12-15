'use client';

import { useState } from 'react';
import { jobs } from './content';
import { testimonials } from './testimonials';

/* ============================================
   JOB BOARD
============================================ */

export function JobBoard() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const modes = [
    'All',
    ...new Set(jobs.map(job => job[4] ?? 'Onsite'))
  ];

  const list = jobs.filter(job => {
    const mode = job[4] ?? 'Onsite';

    return (
      (filter === 'All' || filter === mode) &&
      [...job.slice(0, 4), mode]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    );
  });

  return (
    <>
      <div className="glass flex flex-wrap gap-3 p-4">
        <input
          aria-label="Search job openings"
          className="field min-w-48 flex-1"
          placeholder="Search by title, location, or type…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <div className="flex flex-wrap gap-2">
          {modes.map(mode => (
            <button
              key={mode}
              type="button"
              aria-pressed={filter === mode}
              onClick={() => setFilter(mode)}
              className={
                filter === mode
                  ? 'button'
                  : 'min-h-11 rounded-lg border border-aqua/25 px-4 py-2 text-sm'
              }
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="my-5 text-soft">
        {list.length} preview listings
      </p>

      {list.length === 0 ? (
        <div className="glass p-8">No matching listings.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map(([title, place, experience, pay, mode = 'Onsite']) => (
            <article key={title + place} className="glass grid gap-3 p-5">
              <h2 className="text-xl font-bold">{title}</h2>
              <span className="text-sm font-semibold text-aqua">{mode}</span>
              <p className="text-soft">{place}</p>

              <div className="flex flex-wrap gap-2 text-sm">

                 {/* EXPERIENCE */}

                 <span className="career-info-badge rounded bg-ink px-2 py-1">
                 {experience}
                 </span>

                  {/* SALARY */}

                  <span className="career-info-badge rounded bg-ink px-2 py-1">
                    {pay}
                  </span>

                </div>

              <details className="mt-3">
                <summary className="button">View Details</summary>
                <p className="mt-3 text-soft">
                  Contact PrimeSource for the full description and current availability.
                </p>
                <a
                  className="mt-2 inline-block py-2 font-semibold text-aqua"
                  href={
                    'mailto:connect@primesourcellp.com?subject=' +
                    encodeURIComponent(title)
                  }
                >
                  Enquire about this role
                </a>
              </details>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
/* ============================================
   CLIENT AND CANDIDATE REVIEWS
============================================ */

export function Reviews() {
  const [tab, setTab] = useState('clients');
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = testimonials[tab] || [];
  const currentReview = reviews[activeIndex];

  function changeTab(selectedTab) {
    setTab(selectedTab);
    setActiveIndex(0);
  }

  function nextReview() {
    if (reviews.length <= 1) return;
    setActiveIndex(previous => (previous + 1) % reviews.length);
  }

  function previousReview() {
    if (reviews.length <= 1) return;
    setActiveIndex(previous =>
      (previous - 1 + reviews.length) % reviews.length
    );
  }

  return (
    <>
      <div className="mb-7 flex flex-wrap justify-center gap-3">
        {[
          ['clients', 'Client Reviews'],
          ['candidates', 'Candidate Reviews']
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => changeTab(key)}
            aria-pressed={tab === key}
            className={
              tab === key
                ? 'button'
                : 'min-h-11 rounded-lg border border-aqua/25 px-4 py-2 text-sm'
            }
          >
            {label}
          </button>
        ))}
      </div>

      {currentReview ? (
        <>
          <div
          key={`${tab}-${activeIndex}`}
          className="glass testimonial-animate mx-auto max-w-4xl p-7 text-center md:p-12"
          aria-live="polite"
          aria-atomic="true"
          >
            <p
              className="text-2xl text-gold"
              role="img"
              aria-label={`${currentReview.rating} out of 5 stars`}
            >
              <span aria-hidden="true">
                {'★'.repeat(
                  Math.max(0, Math.min(5, Number(currentReview.rating) || 0))
                )}
              </span>
            </p>

            <blockquote className="mt-5 text-lg leading-8 text-soft">
              “{currentReview.review}”
            </blockquote>

            <p className="mt-6 font-bold text-white">
              {currentReview.name}
            </p>

            <p className="mt-1 text-sm text-soft">
              {currentReview.designation}
              {currentReview.company
                ? `${currentReview.designation ? ', ' : ''}${currentReview.company}`
                : ''}
            </p>
          </div>

          {reviews.length > 1 && (
            <div className="mt-6 flex flex-col items-center gap-4">
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={nextReview}
                  className="button"
                >
                  Next Review →
                </button>
</div>
              {/* NAVIGATION DOTS */}

<div
  className="flex items-center justify-center gap-3"
  role="group"
  aria-label="Select testimonial"
>
  {reviews.map((review, index) => (
    <button
      key={review.id ?? index}
      type="button"
      onClick={() => setActiveIndex(index)}
      aria-label={`Show review ${index + 1} of ${reviews.length}`}
      aria-current={activeIndex === index ? 'true' : undefined}
      style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        border: 'none',
        background: activeIndex === index ? '#ffc723' : '#78d9d6',
        opacity: activeIndex === index ? 1 : 0.45,
        transform: activeIndex === index ? 'scale(1.2)' : 'scale(1)',
        transition: 'background-color 300ms ease, opacity 300ms ease, transform 300ms ease',
        cursor: 'pointer'
    }}
    />
  ))}
</div>



</div>
)}
</>
) : (
  <div className="glass mx-auto max-w-4xl p-8 text-center">
    <p className="text-soft">
      {tab === 'candidates'
        ? 'Candidate reviews are unavailable at the moment.'
        : 'Client reviews are unavailable at the moment.'}
    </p>
  </div>
)}
</>
);
}

/* ============================================
   ENQUIRY FORM
============================================ */

export function Enquiry() {

  function submit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const body = [
      'Name: ' + form.get('name'),
      'Email: ' + form.get('email'),
      'Interest: ' + form.get('interest'),
      '',
      'Message: ' + form.get('message')
    ].join('\n');

    window.location.href =
      'mailto:connect@primesourcellp.com?subject=' +
      encodeURIComponent('Website enquiry') +
      '&body=' +
      encodeURIComponent(body);
  }

  return (
    <form
      onSubmit={submit}
      className="glass grid gap-4 p-6 sm:p-8"
    >

      <h2 className="text-2xl font-bold">
        Send an Enquiry
      </h2>

      <label className="grid gap-2">
        Name
        <input
          className="field"
          name="name"
          autoComplete="name"
          required
        />
      </label>

      <label className="grid gap-2">
        Work email
        <input
          className="field"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </label>

      <label className="grid gap-2">
        I’m interested in
        <select className="field" name="interest">
          {[
            'Software Development',
            'HR Consulting',
            'Payroll Management',
            'Other'
          ].map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2">
        Message
        <textarea
          className="field"
          name="message"
          rows={5}
          required
        />
      </label>

      <button type="submit" className="button">
        Open Email Draft
      </button>

    </form>
  );
}