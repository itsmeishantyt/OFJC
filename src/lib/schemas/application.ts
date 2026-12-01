/**
 * Online admission application, mirroring the college's paper form
 * (public/downloads/College_Admisison_Form.pdf). One schema validates each
 * step in the browser and the whole submission on the server.
 */
import { z } from 'astro/zod';
import {
  choice,
  email,
  mustAccept,
  optionalFile,
  optionalPhone,
  optionalText,
  text,
} from './fields';

export const CLASSES = ['XI', 'IX'] as const;
export const STREAMS = ['arts', 'science', 'commerce'] as const;
export const MEDIUMS = ['assamese', 'english'] as const;
export const MIL_OPTIONS = [
  'Assamese',
  'Alternative English',
  'Hindi',
  'Bodo',
  'Nepali',
  'Bengali',
  'Sanskrit',
] as const;
export const HOSTEL = ['no', 'girls', 'boys'] as const;
export const GENDERS = ['female', 'male', 'other'] as const;
export const CASTES = ['general', 'obc', 'sc', 'st-plains', 'st-hills', 'other'] as const;
export const YES_NO = ['yes', 'no'] as const;
export const BOARDS = ['seba', 'cbse', 'other'] as const;
export const DIVISIONS = ['first', 'second', 'third'] as const;

/** Electives to choose for Class XI, besides English and the MIL subject. */
export const ELECTIVE_COUNT = 4;

const thisYear = new Date().getFullYear();

export const applicationFields = z.object({
  // Step 1: course
  classApplied: choice(CLASSES, 'the class you are applying for'),
  stream: z.enum(STREAMS, { error: () => 'Choose a stream' }).optional(),
  medium: choice(MEDIUMS, 'a medium of instruction'),
  mil: z
    .enum(MIL_OPTIONS, { error: () => 'Choose your MIL or Alternative English subject' })
    .optional(),
  electives: z
    .array(z.string().trim().max(80))
    .max(8)
    .transform((list) => [...new Set(list)])
    .default([]),
  hostel: choice(HOSTEL, 'whether you need a hostel seat'),

  // Step 2: student
  fullName: text('the student’s full name'),
  dateOfBirth: z.iso.date({ error: () => 'Enter the date of birth' }).refine((d) => {
    const age = thisYear - Number(d.slice(0, 4));
    return age >= 12 && age <= 25;
  }, 'Check the date of birth'),
  gender: choice(GENDERS, 'a gender'),
  caste: choice(CASTES, 'a category'),
  religion: optionalText(60),
  teaGarden: choice(YES_NO, 'yes or no'),
  email: email(),
  studentPhone: optionalPhone(),
  village: text('the village or town'),
  postOffice: text('the post office'),
  district: text('the district', 60),
  state: text('the state', 60),
  pin: z
    .string({ error: () => 'Enter the PIN code' })
    .trim()
    .regex(/^\d{6}$/, 'Enter a 6-digit PIN code'),

  // Step 3: parents / guardian
  fatherName: text('the father’s name'),
  fatherPhone: optionalPhone(),
  motherName: text('the mother’s name'),
  motherPhone: optionalPhone(),
  guardianName: optionalText(),
  guardianPhone: optionalPhone(),

  // Step 4: previous education
  schoolName: text('the name of the last school'),
  schoolAddress: text('the school’s address', 200),
  board: choice(BOARDS, 'the board'),
  boardOther: optionalText(80),
  passingYear: z
    .number({ error: () => 'Enter the year you passed' })
    .int()
    .min(thisYear - 6, 'Check the year')
    .max(thisYear, 'Check the year'),
  rollCode: text('the roll code', 20),
  rollNumber: text('the roll number', 20),
  totalMarks: z
    .number({ error: () => 'Enter your total marks' })
    .int()
    .min(0)
    .max(1000, 'Check the total marks'),
  percentage: z
    .number({ error: () => 'Enter your percentage' })
    .min(0, 'Check the percentage')
    .max(100, 'Check the percentage'),
  division: choice(DIVISIONS, 'a division'),

  // Step 5: documents (optional; the originals are checked at the office)
  photo: optionalFile(0.5, ['image/jpeg', 'image/png', 'image/webp'], 'The photo'),
  marksheet: optionalFile(2, ['application/pdf', 'image/jpeg', 'image/png'], 'The mark sheet'),

  // Step 6: declaration
  declaration: mustAccept('Tick the declaration to submit'),
  privacy: mustAccept('Agree to the privacy policy to submit'),

  /** Honeypot: hidden from people; bots fill it in. */
  website: z.string().optional(),
});

export type ApplicationFields = z.infer<typeof applicationFields>;

type CrossFieldInput = {
  classApplied?: unknown;
  stream?: unknown;
  mil?: unknown;
  electives?: unknown;
  fatherPhone?: unknown;
  motherPhone?: unknown;
  guardianPhone?: unknown;
  board?: unknown;
  boardOther?: unknown;
};

/**
 * Rules that span several fields. A plain function (not only a refinement) so
 * the browser can check one step while later steps are still empty. Zod skips
 * object refinements while any field is invalid.
 */
export function crossFieldIssues(
  v: CrossFieldInput,
): { field: keyof ApplicationFields; message: string }[] {
  const issues: { field: keyof ApplicationFields; message: string }[] = [];
  const electives = Array.isArray(v.electives) ? [...new Set(v.electives as string[])] : [];
  if (v.classApplied === 'XI') {
    if (!v.stream) issues.push({ field: 'stream', message: 'Choose a stream' });
    if (!v.mil)
      issues.push({ field: 'mil', message: 'Choose your MIL or Alternative English subject' });
    if (electives.length !== ELECTIVE_COUNT) {
      issues.push({
        field: 'electives',
        message: `Choose exactly ${ELECTIVE_COUNT} more subjects (you have ${electives.length})`,
      });
    } else if (
      v.stream === 'commerce' &&
      !['Accountancy', 'Business Studies'].every((s) => electives.includes(s))
    ) {
      issues.push({
        field: 'electives',
        message: 'Commerce students must take Accountancy and Business Studies',
      });
    }
  }
  if (!v.fatherPhone && !v.motherPhone && !v.guardianPhone) {
    issues.push({
      field: 'fatherPhone',
      message: 'Give at least one parent or guardian phone number',
    });
  }
  if (v.board === 'other' && !v.boardOther) {
    issues.push({ field: 'boardOther', message: 'Enter the name of the board' });
  }
  return issues;
}

export const applicationSchema = applicationFields.superRefine((v, ctx) => {
  for (const issue of crossFieldIssues(v)) {
    ctx.addIssue({ code: 'custom', path: [issue.field], message: issue.message });
  }
});

export type Application = z.infer<typeof applicationSchema>;

/** Field names on each step of the form, in order. Used for step validation and error routing. */
export const APPLICATION_STEPS = [
  {
    id: 'course',
    title: 'Course',
    fields: ['classApplied', 'stream', 'medium', 'mil', 'electives', 'hostel'],
  },
  {
    id: 'student',
    title: 'Student',
    fields: [
      'fullName',
      'dateOfBirth',
      'gender',
      'caste',
      'religion',
      'teaGarden',
      'email',
      'studentPhone',
      'village',
      'postOffice',
      'district',
      'state',
      'pin',
    ],
  },
  {
    id: 'family',
    title: 'Parents',
    fields: [
      'fatherName',
      'fatherPhone',
      'motherName',
      'motherPhone',
      'guardianName',
      'guardianPhone',
    ],
  },
  {
    id: 'education',
    title: 'Previous school',
    fields: [
      'schoolName',
      'schoolAddress',
      'board',
      'boardOther',
      'passingYear',
      'rollCode',
      'rollNumber',
      'totalMarks',
      'percentage',
      'division',
    ],
  },
  { id: 'documents', title: 'Documents', fields: ['photo', 'marksheet'] },
  { id: 'review', title: 'Review', fields: ['declaration', 'privacy'] },
] as const satisfies readonly {
  id: string;
  title: string;
  fields: readonly (keyof ApplicationFields)[];
}[];
