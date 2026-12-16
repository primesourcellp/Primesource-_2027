'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { fetchJob, safeHtml, jobTypeLabel } from '../jobs-api';

const SUBMIT_API = 'https://atsapi.primesourcellp.com/api/forms/apply/';
const EMPTY_FORM = {
  applierName: '', email: '', phoneNumber: '', currentlyWorking: '',
  currentCtc: '', workingCompanyName: '', workRole: '', experience: '',
  currentLocation: '', skills: '', resume: null
};

export default function JobDetails() {
  const jobId = (useSearchParams()?.get('jobId') ?? '').trim();
  const [job, setJob] = useState(null);
  const [status, setStatus] = useState('loading');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!jobId) { setJob(null); setStatus('missing'); return; }
    let cancelled = false;
    setJob(null);
    setShowForm(false);
    setStatus('loading');
    fetchJob(jobId).then(found => {
      if (cancelled) return;
      setJob(found);
      setStatus(found ? 'ready' : 'notfound');
    }).catch(() => { if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [jobId]);

  if (status === 'missing') return <Message title="Job Not Selected" text="Please go back to the Careers page and choose a job." />;
  if (status === 'loading') return <div className="glass mx-auto max-w-4xl p-8">Loading job details…</div>;
  if (status === 'notfound') return <Message title="Job Not Found" text="This job doesn't exist or has been removed." />;
  if (status === 'error') return <Message title="Unable to Load Job" text="Please check your connection and try again." />;
  if (!job) return null;

  const skills = String(job.skillsName ?? '').split(',').map(s => s.trim().replace(/\.$/, '')).filter(Boolean).join(', ');
  return (
    <div className="mx-auto max-w-4xl">
      <style>{`
        .job-rich ul { list-style: disc; padding-left: 1.25rem; }
        .job-rich ol { list-style: decimal; padding-left: 1.25rem; }
        .job-rich li { margin: .3rem 0; }
        .job-rich p, .job-rich div { margin: .35rem 0; }
        .job-rich h4 { margin-top: .9rem; font-weight: 700; color: #fff; }
        .job-row { display: flex; flex-wrap: wrap; gap: .25rem .6rem; }
        .job-row dt { font-weight: 700; color: #fff; }
        .application-modal { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; padding: 1rem; overflow-y: auto; background: rgba(0,0,0,.7); }
        .application-panel { width: 100%; max-width: 680px; max-height: 92dvh; overflow-y: auto; background: #041e22; }
        .application-panel .field { font-family: 'Segoe UI', Arial, sans-serif; font-size: 15px; }
        .application-panel select option { background: white; color: #041e22; }
        .application-panel input[type=file] { padding: 10px; }
        @media (max-width: 640px) { .application-modal { padding: 10px; } .application-panel { max-height: 95dvh; } }
      `}</style>
      <Link href="/career/" className="inline-block py-2 text-soft">← All job openings</Link>
      <article className="glass mt-3 p-6 sm:p-10">
        <p className="text-sm font-semibold uppercase text-aqua">Job Details</p>
        <h1 className="mt-2 text-3xl font-bold">{String(job.jobName ?? '').trim()}</h1>
        <dl className="mt-6 grid gap-2 text-soft">
          {job.jobLocation && <div className="job-row"><dt>Location:</dt><dd>{job.jobLocation}</dd></div>}
          {job.jobType && <div className="job-row"><dt>Type:</dt><dd><span className="rounded bg-ink px-2 py-1 text-sm text-aqua">{jobTypeLabel(job)}</span></dd></div>}
          {job.jobExperience && <div className="job-row"><dt>Experience:</dt><dd>{job.jobExperience}</dd></div>}
          {job.jobSalaryRange && <div className="job-row"><dt>Salary Range:</dt><dd>{job.jobSalaryRange}</dd></div>}
          {job.publicCode && <div className="job-row"><dt>Job Code:</dt><dd>{job.publicCode}</dd></div>}
        </dl>
        {skills && <section className="mt-8"><h2 className="text-xl font-bold text-aqua">Required Skills</h2><p className="mt-2 text-soft">{skills}</p></section>}
        {job.jobDescription && <section className="mt-8"><h2 className="text-xl font-bold text-aqua">Job Description</h2><div className="job-rich mt-2 text-soft" dangerouslySetInnerHTML={{ __html: safeHtml(job.jobDescription) }} /></section>}
        {job.rolesAndResponsibilities && <section className="mt-8"><h2 className="text-xl font-bold text-aqua">Roles &amp; Responsibilities</h2><div className="job-rich mt-2 text-soft" dangerouslySetInnerHTML={{ __html: safeHtml(job.rolesAndResponsibilities) }} /></section>}
        <button type="button" className="button mt-8 w-full" onClick={() => setShowForm(true)}>Apply Now</button>
      </article>
      {showForm && <ApplyForm job={job} onClose={() => setShowForm(false)} />}
    </div>
  );
}

function Message({ title, text }) {
  return <div className="glass mx-auto max-w-2xl p-8 text-center"><h1 className="text-2xl font-bold">{title}</h1><p className="mt-3 text-soft">{text}</p><Link href="/career/" className="button mt-6">View all jobs</Link></div>;
}

function ApplyForm({ job, onClose }) {
  const jobCode = String(job.publicCode ?? '').trim();
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape' && !sending) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, sending]);

  function change(e) {
    const { name, value, type, files } = e.target;
    setForm(previous => ({ ...previous, [name]: type === 'file' ? files?.[0] ?? null : value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!jobCode) { setError('This job does not have a verified application code.'); return; }
    if (!form.resume || form.resume.type !== 'application/pdf' || !form.resume.name.toLowerCase().endsWith('.pdf')) {
      setError('Please upload a PDF résumé.'); return;
    }
    setSending(true);
    setError('');
    try {
      const data = new FormData();
      ['applierName', 'email', 'phoneNumber', 'currentlyWorking', 'currentLocation', 'skills'].forEach(key => data.append(key, form[key]));
      data.append('experience', `${form.experience} years`);
      if (form.currentlyWorking === 'YES') {
        data.append('currentCtc', form.currentCtc);
        data.append('workingCompanyName', form.workingCompanyName);
        data.append('workRole', form.workRole);
      }
      data.append('resume', form.resume);
      const response = await fetch(SUBMIT_API + '?jobId=' + encodeURIComponent(jobCode), { method: 'POST', body: data });
      const text = await response.text();
      let result = null;
      try { result = JSON.parse(text); } catch {}
      if (!response.ok || result?.success === false) throw new Error(result?.error || result?.message || `Submission failed (${response.status}).`);
      if (result?.success !== true) throw new Error('The server response did not confirm submission. Verify the API response format.');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit application.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="application-modal" role="presentation" onClick={() => { if (!sending) onClose(); }}>
      <div className="glass application-panel p-6 sm:p-8" role="dialog" aria-modal="true" aria-labelledby="apply-title" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-4">
          <h2 id="apply-title" className="text-2xl font-bold">Apply: {String(job.jobName ?? '').trim()}</h2>
          <button type="button" aria-label="Close application form" onClick={onClose} disabled={sending} className="min-h-11 rounded-lg border border-aqua/25 px-4 py-2 text-sm">✕</button>
        </div>
        {done ? (
          <div className="mt-6"><p className="text-soft">Application submitted successfully. We'll contact you shortly.</p><Link href="/career/" className="button mt-6">Back to all jobs</Link></div>
        ) : (
          <form onSubmit={submit} className="mt-6 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">Full Name<input className="field" name="applierName" autoComplete="name" value={form.applierName} onChange={change} required /></label>
              <label className="grid gap-2">Email<input className="field" type="email" name="email" autoComplete="email" value={form.email} onChange={change} required /></label>
            </div>
            <label className="grid gap-2">Phone Number<input className="field" type="tel" name="phoneNumber" autoComplete="tel" value={form.phoneNumber} onChange={change} required /></label>
            <label className="grid gap-2">Currently Working?<select className="field" name="currentlyWorking" value={form.currentlyWorking} onChange={change} required><option value="">Select</option><option value="NO">No</option><option value="YES">Yes</option></select></label>
            {form.currentlyWorking === 'YES' && (
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-2">Current CTC (LPA)<input className="field" type="number" min="0" step="0.1" name="currentCtc" value={form.currentCtc} onChange={change} required /></label>
                <label className="grid gap-2">Company Name<input className="field" name="workingCompanyName" value={form.workingCompanyName} onChange={change} required /></label>
                <label className="grid gap-2">Current Role<input className="field" name="workRole" value={form.workRole} onChange={change} required /></label>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">Total Experience (Years)<input className="field" type="number" min="0" step="0.1" name="experience" value={form.experience} onChange={change} required /></label>
              <label className="grid gap-2">Current Location<input className="field" name="currentLocation" value={form.currentLocation} onChange={change} required /></label>
            </div>
            <label className="grid gap-2">Skills (comma separated)<input className="field" name="skills" value={form.skills} onChange={change} required /></label>
            <label className="grid gap-2">Résumé (PDF only)<input className="field" type="file" name="resume" accept=".pdf,application/pdf" onChange={change} required /></label>
            {error && <p role="alert" className="text-gold">{error}</p>}
            <button type="submit" className="button w-full" disabled={sending || !jobCode}>{sending ? 'Submitting…' : 'Submit Application'}</button>
            {!jobCode && <p className="text-sm text-soft">Online submission is unavailable for this job because a valid application code has not been confirmed.</p>}
          </form>
        )}
      </div>
    </div>
  );
}
