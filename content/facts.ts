// Confirmed facts that do not change between languages. Edit scores here, once.
import type { Curriculum, Subject, Tutor } from '@/lib/lead';

export type FounderKey = 'dat' | 'nguyen';
export type Level = 'primary' | 'lower' | 'upper';

/** Put a real portrait in public/images and set its path here, e.g. '/images/dat.jpg'. Until then a labelled placeholder shows. */
export const portraits: Record<FounderKey, string | null> = { dat: null, nguyen: null };

export const founderFacts = {
  dat: {
    gpa: [9.2, 9.4, 9.6],
    gpaAverage: '9.4',
    exam: [['math', '9.0'], ['physics', '8.75'], ['computer-science', '8.5']] as [Subject, string][],
    examTotal: '26.25',
    ielts: '7.0',
    scholarships: [
      { school: 'Vietnamese-German University (VGU)', percent: 100 },
      { school: 'University of Economics and Finance (UEF)', percent: 100 },
      { school: 'Hoa Sen University (HSU)', percent: 75 },
    ],
  },
  nguyen: {
    gpa: [9.7, 9.7, 9.7],
    gpaAverage: '9.7',
    exam: [['math', '8.4'], ['chemistry', '9.0'], ['english', '10.0']] as [Subject, string][],
    examTotal: '27.4',
    ielts: '7.5',
    scholarships: [
      { school: 'University of Economics and Finance (UEF)', percent: 100 },
      { school: 'RMIT University', percent: 50 },
    ],
  },
};

export const cambridge = {
  aLevel: [['Chemistry', 'A*'], ['Mathematics', 'A'], ['Business', 'A']],
  igcse: [
    ['Biology', 'A*'], ['Chemistry', 'A*'], ['Computer Science', 'A*'], ['Mathematics', 'A*'], ['Physics', 'A*'],
    ['First Language English', 'B'],
  ],
};

export type SubjectKey = Exclude<Subject, 'science' | 'other'>;
export type Offering = { subject: SubjectKey; curriculum: Curriculum; levels: Level[]; tutor: Tutor };

/** What each founder proposes to teach. 'advise' means the tutor is confirmed during the consultation. */
export const offerings: Offering[] = [
  { subject: 'math', curriculum: 'moet', levels: ['primary', 'lower', 'upper'], tutor: 'dat' },
  { subject: 'math', curriculum: 'bilingual', levels: ['primary', 'lower', 'upper'], tutor: 'nguyen' },
  { subject: 'math', curriculum: 'cambridge-primary', levels: ['primary'], tutor: 'nguyen' },
  { subject: 'math', curriculum: 'cambridge-lower-secondary', levels: ['lower'], tutor: 'nguyen' },
  { subject: 'math', curriculum: 'igcse', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'math', curriculum: 'a-level', levels: ['upper'], tutor: 'nguyen' },
  { subject: 'physics', curriculum: 'moet', levels: ['lower', 'upper'], tutor: 'dat' },
  { subject: 'physics', curriculum: 'igcse', levels: ['lower', 'upper'], tutor: 'advise' },
  { subject: 'chemistry', curriculum: 'moet', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'chemistry', curriculum: 'bilingual', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'chemistry', curriculum: 'igcse', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'chemistry', curriculum: 'a-level', levels: ['upper'], tutor: 'nguyen' },
  { subject: 'biology', curriculum: 'igcse', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'english', curriculum: 'moet', levels: ['primary', 'lower', 'upper'], tutor: 'nguyen' },
  { subject: 'english', curriculum: 'bilingual', levels: ['primary', 'lower', 'upper'], tutor: 'nguyen' },
  { subject: 'english', curriculum: 'igcse', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'computer-science', curriculum: 'moet', levels: ['lower', 'upper'], tutor: 'dat' },
  { subject: 'computer-science', curriculum: 'igcse', levels: ['lower', 'upper'], tutor: 'nguyen' },
  { subject: 'programming', curriculum: 'other', levels: ['lower', 'upper'], tutor: 'dat' },
  { subject: 'business', curriculum: 'a-level', levels: ['upper'], tutor: 'nguyen' },
  { subject: 'logic', curriculum: 'moet', levels: ['primary', 'lower'], tutor: 'dat' },
];

export const landmarkPhoto = {
  author: 'Viet Phi',
  source: 'https://commons.wikimedia.org/wiki/File:20210616_Ho_Chi_Minh_City_view_from_Thu_Duc_city.png',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
};
