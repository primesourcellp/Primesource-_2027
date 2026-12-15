/* ============================================
   JOB APIs
   Both return the same list of open jobs.
   The first one that works is used.
============================================ */

const JOB_APIS = [
  'https://primesourcellp.com/fetch-jobs.php',      // 1st: PHP proxy (works from any site)
  'https://atsapi.primesourcellp.com/jobs/active'   // 2nd: ATS directly (backup)
];

const clean = value => String(value ?? '').trim();

/* Load all jobs: try each API in order */
export async function fetchJobs() {
  let lastError = null;

  for (const url of JOB_APIS) {
    try {
      const res = await fetch(url + '?_=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Unexpected response');
      return data.map(job => ({ ...job, id: jobIdOf(job) }));
    } catch (error) {
      console.warn('Job API failed:', url, error.message);
      lastError = error;
    }
  }

  throw lastError || new Error('Unable to load jobs');
}

/* Load one job for the details page.
   (The single-job API addresses return 403, so we load the list and find the job.) */
export async function fetchJob(id) {
  try {
    const jobs = await fetchJobs();
    return jobs.find(job => job.id === clean(id)) || readSaved(id);
  } catch (error) {
    const saved = readSaved(id);
    if (saved) return saved;
    throw error;
  }
}

/* Each job's ID (used in the View Details link):
   the job code if it has one, e.g. PSCL000JOB542,
   otherwise lookup:title|location|experience|salary|type (same as the live site) */
export function jobIdOf(job) {
  const code = clean(job?.publicCode);
  if (code) return code;
  return 'lookup:' + [job?.jobName, job?.jobLocation, job?.jobExperience, job?.jobSalaryRange, job?.jobType]
    .map(value => clean(value).toLowerCase())
    .join('|');
}

/* Keep a copy of the clicked job, so the details page opens instantly */
export function saveJob(job) {
  try { sessionStorage.setItem('career-job:' + job.id, JSON.stringify(job)); } catch {}
}

function readSaved(id) {
  try {
    const saved = sessionStorage.getItem('career-job:' + clean(id));
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

/* "ONSITE" -> "Onsite" */
export function jobTypeLabel(job) {
  const type = clean(job?.jobType || 'Onsite').toLowerCase();
  return type.charAt(0).toUpperCase() + type.slice(1);
}

/* Descriptions come as plain text or HTML from the ATS editor.
   Keep simple formatting only; remove scripts, styles and attributes. */
export function safeHtml(text) {
  const value = clean(text);
  if (!value) return '';

  if (!/<[a-z][\s\S]*>/i.test(value)) {
    const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return value
      .split(/\n\s*\n/)
      .map(p => '<p>' + escape(p.replace(/\s*\n\s*/g, ' ')) + '</p>')
      .join('');
  }

  const allowed = ['p', 'br', 'ul', 'ol', 'li', 'b', 'strong', 'i', 'em', 'u', 'div', 'span', 'h3', 'h4'];
  return value
    .replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(\/?)(h1|h2)\b[^>]*>/gi, '<$1h4>')
    .replace(/<(\/?)([a-z0-9]+)\b[^>]*>/gi, (match, slash, tag) =>
      allowed.includes(tag.toLowerCase()) ? '<' + slash + tag.toLowerCase() + '>' : ''
    );
}
