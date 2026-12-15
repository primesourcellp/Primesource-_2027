'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { fetchJob, safeHtml, jobTypeLabel } from '../jobs-api';

const SUBMIT_API = 'https://primesourcellp.com/submit-ats.php';

/* ============================================
   JOB DETAILS  (/apply/?jobId=...)
============================================ */

export default function JobDetails() {
  const jobId = (useSearchParams()?.get('jobId') ?? '').trim();
  const [job, setJob] = useState(null);
  const [status, setStatus] = useState(jobId ? 'loading' : 'missing'); // loading | ready | notfound | error | missing
  const [showForm, setShowForm] = useState(false);

  function loadJob() {
    if (!jobId) return;
    setStatus('loading');
    fetchJob(jobId)
      .then(found => {
        setJob(found);
        setStatus(found ? 'ready' : 'notfound');
      })
      .catch(() => setStatus('error'));
  }

  useEffect(loadJob, [jobId]);

  if (status === 'missing') {
    return <Message title="Job Not Selected" text="Please go back to the Careers page and choose a job." />;
  }
  if (status === 'loading') {
    return <div className="glass mx-auto max-w-4xl p-8">Loading job details…</div>;
  }
  if (status === 'notfound') {
    return <Message title="Job Not Found" text="This job doesn't exist or has been removed." />;
  }
  if (status === 'error') {
    return <Message title="Unable to Load Job" text="Please check your connection and try again." onRetry={loadJob} />;
  }

  const skills = String(job.skillsName ?? '')
    .split(',')
    .map(skill => skill.trim().replace(/\.$/, ''))
    .filter(Boolean)
    .join(', ');

  return (
    <div className="mx-auto max-w-4xl">
      {/* Bullets and spacing inside descriptions (the CSS reset removes them) */}
      <style>{`
        .job-rich ul { list-style: disc; padding-left: 1.25rem; }
        .job-rich ol { list-style: decimal; padding-left: 1.25rem; }
        .job-rich li { margin: 0.3rem 0; }
        .job-rich li:has(> ul:only-child), .job-rich li:has(> div:only-child) { list-style: none; }
        .job-rich p, .job-rich div { margin: 0.35rem 0; }
        .job-rich h4 { margin-top: 0.9rem; font-weight: 700; color: #fff; }
        .job-row { display: flex; flex-wrap: wrap; gap: 0.25rem 0.6rem; }
        .job-row dt { font-weight: 700; color: #fff; }
      `}</style>

      <Link href="/career/" className="inline-block py-2 text-soft">← All job openings</Link>

      <article className="glass mt-3 p-6 sm:p-10">
        <p className="text-sm font-semibold uppercase text-aqua">Job Details</p>
        <h1 className="mt-2 text-3xl font-bold">{String(job.jobName ?? '').trim()}</h1>

        {/* SUMMARY */}

        <dl className="mt-6 grid gap-2 text-soft">
          {job.jobLocation && <div className="job-row"><dt>Location:</dt><dd>{job.jobLocation}</dd></div>}
          {job.jobType && (
            <div className="job-row">
              <dt>Type:</dt>
              <dd><span className="rounded bg-ink px-2 py-1 text-sm text-aqua">{jobTypeLabel(job)}</span></dd>
            </div>
          )}
          {job.jobExperience && <div className="job-row"><dt>Experience:</dt><dd>{job.jobExperience}</dd></div>}
          {job.jobSalaryRange && <div className="job-row"><dt>Salary Range:</dt><dd>{job.jobSalaryRange}</dd></div>}
          {job.publicCode && <div className="job-row"><dt>Job Code:</dt><dd>{job.publicCode}</dd></div>}
        </dl>

        {/* REQUIRED SKILLS */}

        {skills && (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-aqua">Required Skills</h2>
            <p className="mt-2 text-soft">{skills}</p>
          </section>
        )}

        {/* JOB DESCRIPTION */}

        {job.jobDescription && (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-aqua">Job Description</h2>
            <div className="job-rich mt-2 text-soft" dangerouslySetInnerHTML={{ __html: safeHtml(job.jobDescription) }} />
          </section>
        )}

        {/* ROLES & RESPONSIBILITIES */}

        {job.rolesAndResponsibilities && (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-aqua">Roles &amp; Responsibilities</h2>
            <div className="job-rich mt-2 text-soft" dangerouslySetInnerHTML={{ __html: safeHtml(job.rolesAndResponsibilities) }} />
          </section>
        )}

        <button type="button" className="button mt-8 w-full" onClick={() => setShowForm(true)}>
          Apply Now
        </button>
      </article>

      {showForm && <ApplyForm job={job} onClose={() => setShowForm(false)} />}
    </div>
  );
}

function Message({ title, text, onRetry }) {
  return (
    <div className="glass mx-auto max-w-2xl p-8 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-3 text-soft">{text}</p>
      {onRetry
        ? <button type="button" className="button mt-6" onClick={onRetry}>Retry</button>
        : <Link href="/career/" className="button mt-6">View all jobs</Link>}
    </div>
  );
}

/* ============================================
   APPLICATION FORM  (sends to submit-ats.php, same as the live site)
============================================ */

const EMPTY_FORM = {
  applierName: '', email: '', phoneNumber: '', currentlyWorking: '', currentCtc: '',
  workingCompanyName: '', workRole: '', experience: '', currentLocation: '', skills: '', resume: null
};

function ApplyForm({ job, onClose }) {
  const jobCode = String(job.publicCode ?? '').trim();
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function change(e) {
    const { name, value, type, files } = e.target;
    setForm(previous => ({ ...previous, [name]: type === 'file' ? files[0] : value }));
  }

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      const data = new FormData();
      ['applierName', 'email', 'phoneNumber', 'currentLocation', 'currentlyWorking', 'skills']
        .forEach(key => data.append(key, form[key]));
      if (form.experience) data.append('experience', form.experience + ' years');
      if (form.currentlyWorking === 'YES') {
        if (form.currentCtc) data.append('currentCtc', parseFloat(form.currentCtc));
        if (form.workingCompanyName) data.append('workingCompanyName', form.workingCompanyName);
        if (form.workRole) data.append('workRole', form.workRole);
      }
      if (form.resume) data.append('resume', form.resume);

      const res = await fetch(SUBMIT_API + '?jobId=' + encodeURIComponent(jobCode), { method: 'POST', body: data });
      if (!res.ok) {
        let message = 'Submission failed (' + res.status + ')';
        try { const body = await res.json(); message = body.error || body.message || message; } catch {}
        throw new Error(message);
      }

      setDone(true);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message === 'Failed to fetch'
        ? 'Could not reach the application service. Please try again later.'
        : err.message);
    } finally {
      setSending(false);
    }
  }

  const title = String(job.jobName ?? '').trim();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-title"
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(0,0,0,.65)', display: 'grid', placeItems: 'center', padding: '1rem', overflowY: 'auto' }}
    >
      <div
        className="glass w-full max-w-2xl p-6 sm:p-8"
        onClick={e => e.stopPropagation()}
        style={{ background: 'var(--color-ink)', maxHeight: '92dvh', overflowY: 'auto' }}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="apply-title" className="text-2xl font-bold">Apply: {title}</h2>
          <button type="button" aria-label="Close" onClick={onClose} className="min-h-11 rounded-lg border border-aqua/25 px-4 py-2 text-sm">✕</button>
        </div>

        {!jobCode ? (
          /* Jobs without a job code can't be linked to an application in the ATS */
          <div className="mt-5">
            <p className="text-soft">Online applications aren't open for this role yet. Please email your résumé and we'll get back to you.</p>
            <a
              className="button mt-5"
              href={'mailto:connect@primesourcellp.com?subject=' + encodeURIComponent('Application: ' + title + ' (' + (job.jobLocation ?? '') + ')')}
            >
              Email your résumé
            </a>
          </div>
        ) : done ? (
          <div className="mt-5">
            <p className="text-soft">Application submitted. We'll contact you shortly.</p>
            <Link href="/career/" className="button mt-5">Back to all jobs</Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">Full name<input className="field" name="applierName" autoComplete="name" value={form.applierName} onChange={change} required /></label>
              <label className="grid gap-2">Email<input className="field" type="email" name="email" autoComplete="email" value={form.email} onChange={change} required /></label>
            </div>
            <label className="grid gap-2">Phone number<input className="field" type="tel" name="phoneNumber" autoComplete="tel" value={form.phoneNumber} onChange={change} required /></label>
            <label className="grid gap-2">Currently working?
              <select className="field" name="currentlyWorking" value={form.currentlyWorking} onChange={change} required>
                <option value="">Select</option>
                <option value="NO">No</option>
                <option value="YES">Yes</option>
              </select>
            </label>
            {form.currentlyWorking === 'YES' && (
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-2">Current CTC (LPA)<input className="field" type="number" step="0.1" min="0" name="currentCtc" value={form.currentCtc} onChange={change} required /></label>
                <label className="grid gap-2">Company name<input className="field" name="workingCompanyName" value={form.workingCompanyName} onChange={change} required /></label>
                <label className="grid gap-2">Role<input className="field" name="workRole" value={form.workRole} onChange={change} required /></label>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">Total experience (years)<input className="field" type="number" step="0.1" min="0" name="experience" value={form.experience} onChange={change} required /></label>
              <label className="grid gap-2">Current location<input className="field" name="currentLocation" value={form.currentLocation} onChange={change} required /></label>
            </div>
            <label className="grid gap-2">Skills (comma separated)<input className="field" name="skills" value={form.skills} onChange={change} required /></label>
            <label className="grid gap-2">Résumé (PDF only)<input className="field" type="file" name="resume" accept="application/pdf" onChange={change} required /></label>
            {error && <p role="alert" className="text-gold">{error}</p>}
            <button type="submit" className="button w-full" disabled={sending}>
              {sending ? 'Submitting…' : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
