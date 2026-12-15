import { Suspense } from 'react';
import { Frame, Section } from '../ui';
import JobDetails from './job-details';

export const metadata = {
  title: 'Apply for a Role'
};

/* One page for every job: /apply/?jobId=<job code or lookup id>
   The job is loaded in the browser from the APIs in app/jobs-api.js */

export default function ApplyPage() {
  return (
    <Frame active="Career">
      <Section>
        <Suspense fallback={<div className="glass mx-auto max-w-4xl p-8">Loading job details…</div>}>
          <JobDetails />
        </Suspense>
      </Section>
    </Frame>
  );
}
