/**
 * Sample procedure documents bundled with the demo.
 *
 * Source files live in `/public/samples/*.txt` so they're served as
 * static assets and can be fetched client-side, then wrapped as a File
 * and pushed through the same upload pipeline a real document uses.
 */

export interface SampleProcedure {
  /** Stable slug used in URLs and analytics. */
  slug: string;
  /** Public path served by Next.js (resolves under /public). */
  path: string;
  /** Filename presented to the analyzer (drives the metadata.filename field). */
  filename: string;
  /** Short label shown on the sample button. */
  label: string;
  /** One-line preview of what the reviewer will see in the report. */
  expectation: string;
}

export const SAMPLE_PROCEDURES: SampleProcedure[] = [
  {
    slug: 'rich-reaction-wheel',
    path: '/samples/01-rich-reaction-wheel-assembly.txt',
    filename: 'reaction-wheel-assembly-procedure.txt',
    label: 'Well-structured procedure',
    expectation:
      'Full aerospace procedure with revisions, sign-offs, and safety blocks — should largely pass.',
  },
  {
    slug: 'gaps-thruster-valve',
    path: '/samples/02-gaps-thruster-valve-replacement.txt',
    filename: 'thruster-valve-replacement.txt',
    label: 'Procedure with gaps',
    expectation:
      'Deliberately incomplete — missing safety warnings, vague steps, no verification — should surface critical findings.',
  },
];

/**
 * Fetch a sample procedure and wrap it as a File so it can flow through the
 * same upload handler as a user-supplied document. Throws on network failure
 * or non-200 response so the caller can surface a clean error.
 */
export async function fetchSampleAsFile(
  sample: SampleProcedure,
): Promise<File> {
  const response = await fetch(sample.path, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(
      `Failed to load sample "${sample.label}" (HTTP ${response.status})`,
    );
  }
  const blob = await response.blob();
  return new File([blob], sample.filename, { type: 'text/plain' });
}
