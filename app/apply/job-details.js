'use client';

import { useEffect, useRef, useState } from 'react';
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

  if (status === 'missing') return <Message title="Job Not Selected" text="Please return to Careers and choose a job." />;
  if (status === 'loading') return <div className="glass mx-auto max-w-4xl p-8" role="status">Loading job details…</div>;
  if (status === 'notfound') return <Message title="Job Not Found" text="This job is unavailable or has been removed." />;
  if (status === 'error') return <Message title="Unable to Load Job" text="Please check your connection and refresh the page." />;
  if (!job) return null;

  const skills = String(job.skillsName ?? '').split(',').map(s => s.trim().replace(/\.$/, '')).filter(Boolean).join(', ');
  return (
    <div className="job-application-page mx-auto max-w-4xl">
      <style>{`
        .job-application-page .job-rich ul { list-style: disc; padding-left: 1.25rem; }
        .job-application-page .job-rich ol { list-style: decimal; padding-left: 1.25rem; }
        .job-application-page .job-rich li { margin: .35rem 0; }
        .job-application-page .job-rich p, .job-application-page .job-rich div { margin: .4rem 0; }
        .job-application-page .job-rich h4 { margin-top: 1rem; font-weight: 700; color: #fff; }
        .job-application-page .job-row { display: flex; flex-wrap: wrap; gap: .25rem .6rem; }
        .job-application-page .job-row dt { font-weight: 700; color: #fff; }
        .application-modal { position: fixed; inset: 0; z-index: 1000; display: flex; align-items: flex-start; justify-content: center; padding: 18px; overflow-y: auto; background: rgba(0,12,16,.82); backdrop-filter: blur(8px); }
        .application-panel { width: 100%; max-width: 960px; max-height: none; overflow: visible; margin: auto; background: #061f24; border: 1px solid rgba(120,217,214,.32); border-radius: 22px; box-shadow: 0 30px 90px rgba(0,0,0,.55); color: #fff; font-family: 'Segoe UI', Arial, sans-serif; }
        .application-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 14px 24px; background: linear-gradient(115deg,#075a55,#168e83); }
        .application-eyebrow { color: #c7f7ee; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .16em; }
        .application-header h2 { font-size: clamp(20px,3vw,27px); font-weight: 700; line-height: 1.25; margin-top: 5px; }
        .application-close { width: 44px; height: 44px; flex-shrink: 0; border: 1px solid rgba(255,255,255,.35); border-radius: 12px; background: rgba(255,255,255,.1); color: #fff; font-size: 20px; }
        .application-close:hover { background: rgba(255,255,255,.2); }
        .application-form { display: grid; gap: 12px; padding: 18px 24px 22px; }
        .application-section { display: grid; gap: 10px; }
        .application-section-title { font-size: 14px; font-weight: 700; color: #ffc723; letter-spacing: .03em; border-bottom: 1px solid rgba(120,217,214,.18); padding-bottom: 10px; }
        .application-fields-2 { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px; }
        .application-fields-3 { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 14px; }
        .application-form label { display: grid; gap: 7px; min-width: 0; font-size: 13px; font-weight: 600; color: #d8eeee; }
        .application-form .field { width: 100%; min-height: 40px; padding: 8px 12px; border: 1px solid #34646b; border-radius: 10px; background: #102f35; color: #fff; font: 14px 'Segoe UI',Arial,sans-serif; }
        .application-form .field:focus-visible { outline: 2px solid #4deeea; outline-offset: 1px; border-color: #4deeea; }
        .application-form select option { background: #102f35; color: #fff; }
        .application-form input[type=file] { padding: 10px; height: auto; }
        .application-upload { border: 1px dashed #4b8c8b; border-radius: 12px; padding: 15px; background: rgba(77,238,234,.04); }
        .application-hint { font-size: 12px; font-weight: 400; color: #a7c7ca; }
        .application-submit { min-height: 44px; border: 0; border-radius: 12px; background: linear-gradient(110deg,#ffc723,#ffdf70); color: #061f24; font: 700 16px 'Segoe UI',Arial,sans-serif; cursor: pointer; transition: transform .2s,box-shadow .2s; }
        .application-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(255,199,35,.22); }
        .application-submit:disabled { opacity: .55; cursor: not-allowed; }
        .application-error { color: #ffe39c; font-size: 14px; line-height: 1.5; }
        .application-success { padding: 32px; line-height: 1.7; }
        @media (max-width: 640px) { .application-modal { padding: 10px; overflow-y: auto; } .application-panel { max-width: 100%; max-height: none; overflow: visible; border-radius: 15px; } .application-header { padding: 18px; } .application-form { padding: 16px; } .application-fields-2,.application-fields-3 { grid-template-columns: 1fr; } }
        @media (prefers-reduced-motion: reduce) { .application-submit { transition: none; } }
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
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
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
      <div className="application-panel" role="dialog" aria-modal="true" aria-labelledby="apply-title" onClick={e => e.stopPropagation()}>
        <div className="application-header">
          <div><p className="application-eyebrow">PrimeSource careers · Application</p><h2 id="apply-title">Apply: {String(job.jobName ?? '').trim()}</h2></div>
          <button ref={closeButtonRef} type="button" aria-label="Close application form" onClick={onClose} disabled={sending} className="application-close">✕</button>
        </div>
        {done ? (
          <div className="application-success"><h3 className="text-xl font-bold">Application submitted</h3><p className="mt-3 text-soft">Your application was accepted by the service. We'll contact you shortly.</p><Link href="/career/" className="button mt-6">Back to all jobs</Link></div>
        ) : (
          <form onSubmit={submit} className="application-form">
            <div className="application-section">
              <h3 className="application-section-title">01 · Personal information</h3>
              <div className="application-fields-2">
                <label>Full name<input className="field" name="applierName" autoComplete="name" placeholder="Your full name" value={form.applierName} onChange={change} required /></label>
                <label>Email address<input className="field" type="email" name="email" autoComplete="email" placeholder="name@example.com" value={form.email} onChange={change} required /></label>
              </div>
              <label>Phone number<input className="field" type="tel" name="phoneNumber" autoComplete="tel" placeholder="Phone number" value={form.phoneNumber} onChange={change} required /></label>
            </div>
            <div className="application-section">
              <h3 className="application-section-title">02 · Professional details</h3>
              <label>Currently working?<select className="field" name="currentlyWorking" value={form.currentlyWorking} onChange={change} required><option value="">Select an option</option><option value="NO">No</option><option value="YES">Yes</option></select></label>
              {form.currentlyWorking === 'YES' && (
                <div className="application-fields-3">
                  <label>Current CTC (LPA)<input className="field" type="number" min="0" step="0.1" name="currentCtc" value={form.currentCtc} onChange={change} required /></label>
                  <label>Company name<input className="field" name="workingCompanyName" value={form.workingCompanyName} onChange={change} required /></label>
                  <label>Current role<input className="field" name="workRole" value={form.workRole} onChange={change} required /></label>
                </div>
              )}
              <div className="application-fields-2">
                <label>Total experience (years)<input className="field" type="number" min="0" step="0.1" name="experience" value={form.experience} onChange={change} required /></label>
                <label>Current location<input className="field" name="currentLocation" placeholder="City, State" value={form.currentLocation} onChange={change} required /></label>
              </div>
              <label>Skills (comma separated)<input className="field" name="skills" placeholder="e.g. AutoCAD, Project Management" value={form.skills} onChange={change} required /></label>
            </div>
            <div className="application-section">
              <h3 className="application-section-title">03 · Résumé</h3>
              <label className="application-upload">Upload your résumé (PDF only)<input className="field" type="file" name="resume" accept=".pdf,application/pdf" onChange={change} required /><span className="application-hint">Choose a PDF document to attach to your application.</span></label>
            </div>
            {error && <p role="alert" className="application-error">{error}</p>}
            <button type="submit" className="application-submit" disabled={sending || !jobCode}>{sending ? 'Submitting…' : 'Submit Application →'}</button>
            {!jobCode && <p className="application-hint">Online submission is unavailable for this job because a valid application code has not been confirmed.</p>}
          </form>
        )}
      </div>
    </div>
  );
}
