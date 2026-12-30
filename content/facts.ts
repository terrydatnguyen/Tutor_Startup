// Confirmed facts that do not change between languages. Edit scores here, once.
import type { Subject } from '@/lib/lead';

export type PersonKey = 'dat' | 'nguyen' | 'ngan';

/** Who appears on the website, in this order. To add a tutor who is not a founder, see "Thêm gia sư" in README.md. */
export const founderKeys: PersonKey[] = ['dat', 'nguyen'];
export const tutorKeys: PersonKey[] = ['ngan'];
export const personKeys = [...founderKeys, ...tutorKeys];
export const isPerson = (value: string | undefined): value is PersonKey => (personKeys as (string | undefined)[]).includes(value);

export type Facts = {
  /** A real portrait in public/images, 4:5 with a transparent background. While null, a labelled placeholder shows. */
  portrait: string | null;
  ielts?: string;
  /** Out of 1600. */
  sat?: string;
  /** VNU-HCM competency assessment (ĐGNL), out of 1200. */
  aptitude?: string;
  /** Yearly averages for grades 10, 11 and 12. */
  gpa?: number[];
  gpaAverage?: string;
  exam?: [Subject, string][];
  examTotal?: string;
  aLevel?: [string, string][];
  igcse?: [string, string][];
  scholarships: { school: string; percent: number }[];
};

export const facts: Record<PersonKey, Facts> = {
  dat: {
    portrait: '/images/dat.webp',
    ielts: '7.0',
    gpa: [9.2, 9.4, 9.6],
    gpaAverage: '9.6',
    exam: [['math', '9.0'], ['physics', '8.75'], ['computer-science', '8.5']],
    examTotal: '26.25',
    scholarships: [
      { school: 'Vietnamese-German University (VGU)', percent: 100 },
      { school: 'University of Economics and Finance (UEF)', percent: 100 },
      { school: 'Hoa Sen University (HSU)', percent: 75 },
    ],
  },
  nguyen: {
    portrait: '/images/nguyen.webp',
    ielts: '7.5',
    gpa: [9.7, 9.7, 9.7],
    gpaAverage: '9.7',
    exam: [['math', '8.4'], ['chemistry', '9.0'], ['english', '10.0']],
    examTotal: '27.4',
    aLevel: [['Chemistry', 'A*'], ['Mathematics', 'A'], ['Business', 'A']],
    igcse: [
      ['Biology', 'A*'], ['Chemistry', 'A*'], ['Computer Science', 'A*'], ['Mathematics', 'A*'], ['Physics', 'A*'],
      ['First Language English', 'B'],
    ],
    scholarships: [
      { school: 'University of Economics and Finance (UEF)', percent: 100 },
      { school: 'RMIT University', percent: 50 },
    ],
  },
  ngan: {
    portrait: '/images/ngan.webp',
    ielts: '8.0',
    sat: '1560',
    aptitude: '1008',
    exam: [['math', '9.0'], ['physics', '8.75'], ['english', '10.0']],
    examTotal: '27.75',
    scholarships: [
      { school: 'Lingnan University, Hong Kong', percent: 100 },
      { school: 'University of Wollongong, Australia', percent: 30 },
      { school: 'La Trobe University, Australia', percent: 25 },
    ],
  },
};
