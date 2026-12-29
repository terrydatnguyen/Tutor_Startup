// Confirmed facts that do not change between languages. Edit scores here, once.
import type { Subject } from '@/lib/lead';

export type PersonKey = 'dat' | 'nguyen';

/** Who appears on the website, in this order. To add a tutor who is not a founder, see "Thêm gia sư" in README.md. */
export const founderKeys: PersonKey[] = ['dat', 'nguyen'];
export const tutorKeys: PersonKey[] = [];
export const personKeys = [...founderKeys, ...tutorKeys];

export type Facts = {
  /** Put a real portrait in public/images and set its path here, e.g. '/images/dat.jpg'. Until then a labelled placeholder shows. */
  portrait: string | null;
  ielts?: string;
  /** Yearly averages for grades 10, 11 and 12. */
  gpa?: number[];
  gpaAverage?: string;
  exam?: [Subject, string][];
  examTotal?: string;
  /** Confirmed lower bound when total time teaching is unavailable. */
  minimumTeachingYears?: number;
  aLevel?: [string, string][];
  igcse?: [string, string][];
  scholarships: { school: string; percent: number }[];
};

export const facts: Record<PersonKey, Facts> = {
  dat: {
    portrait: null,
    ielts: '7.0',
    gpa: [9.2, 9.4, 9.6],
    gpaAverage: '9.4',
    exam: [['math', '9.0'], ['physics', '8.75'], ['computer-science', '8.5']],
    examTotal: '26.25',
    minimumTeachingYears: 0.5,
    scholarships: [
      { school: 'Vietnamese-German University (VGU)', percent: 100 },
      { school: 'University of Economics and Finance (UEF)', percent: 100 },
      { school: 'Hoa Sen University (HSU)', percent: 75 },
    ],
  },
  nguyen: {
    portrait: null,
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
};
