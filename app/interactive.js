'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { testimonials } from './testimonials';
import { fetchJobs, saveJob, jobTypeLabel } from './jobs-api';

/* ============================================
   JOB BOARD
   Jobs come from the APIs listed in app/jobs-api.js
============================================ */

const JOBS_PER_PAGE = 12;

export function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);

  function loadJobs() {
    setStatus('loading');
    fetchJobs()
      .then(list => {
        setJobs(list);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }

  useEffect(loadJobs, []);
  useEffect(() => setPage(1), [query, filter]);

  const modes = ['All', 'Remote', 'Onsite', 'Hybrid'];

  const list = jobs.filter(job =>
    (filter === 'All' || jobTypeLabel(job) === filter) &&
    [job.jobName, job.jobLocation, job.skillsName, job.jobType]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  const pages = Math.max(1, Math.ceil(list.length / JOBS_PER_PAGE));
  const pageJobs = list.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE);

  function goToPage(number) {
    setPage(number);
    document.getElementById('job-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <div className="glass flex flex-wrap gap-3 p-4">
        <input
          aria-label="Search job openings"
          className="field min-w-48 flex-1"
          placeholder="Search by title, location, skills, or type…"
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

      {status === 'loading' && (
        <div className="glass mt-5 p-8">Loading job openings…</div>
      )}

      {status === 'error' && (
        <div className="glass mt-5 p-8">
          <p>Unable to load job openings right now.</p>
          <button type="button" className="button mt-5" onClick={loadJobs}>
            Retry
          </button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <p id="job-list" role="status" className="my-5 text-soft">
            {list.length} jobs found{list.length > 0 && ` · Page ${page} of ${pages}`}
          </p>

          {list.length === 0 ? (
            <div className="glass p-8">No matching jobs.</div>
          ) : (
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pageJobs.map((job, index) => (
                <article
                  key={job.id + index}
                  className="glass grid gap-3 p-5"
                >
                  <h2 className="text-xl font-bold">{String(job.jobName ?? '').trim()}</h2>
                  <span className="text-sm font-semibold text-aqua">{jobTypeLabel(job)}</span>
                  <p className="text-soft">{job.jobLocation}</p>

                  <div className="flex flex-wrap gap-2 text-sm">

                    {/* EXPERIENCE */}

                    {job.jobExperience && (
                      <span className="career-info-badge rounded bg-ink px-2 py-1">
                        {job.jobExperience}
                      </span>
                    )}

                    {/* SALARY */}

                    {job.jobSalaryRange && (
                      <span className="career-info-badge rounded bg-ink px-2 py-1">
                        {job.jobSalaryRange}
                      </span>
                    )}

                  </div>

                  {/* VIEW DETAILS → opens /apply/?jobId=... */}

                  <Link
                    href={'/apply/?jobId=' + encodeURIComponent(job.id)}
                    prefetch={false}
                    onClick={() => saveJob(job)}
                    className="button mt-3"
                  >
                    View Details →
                  </Link>
                </article>
              ))}
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-7 flex flex-wrap justify-center gap-2" aria-label="Job pages">
              {Array.from({ length: pages }, (_, i) => i + 1).map(number => (
                <button
                  key={number}
                  type="button"
                  aria-current={number === page ? 'page' : undefined}
                  onClick={() => goToPage(number)}
                  className={
                    number === page
                      ? 'button'
                      : 'min-h-11 rounded-lg border border-aqua/25 px-4 py-2 text-sm'
                  }
                >
                  {number}
                </button>
              ))}
            </nav>
          )}
        </>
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