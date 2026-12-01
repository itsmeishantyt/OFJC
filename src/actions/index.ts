import { randomInt } from 'node:crypto';
import { ActionError, defineAction } from 'astro:actions';
import { applicationSchema } from '@/lib/schemas/application';
import { contactSchema } from '@/lib/schemas/contact';
import { db } from '@/lib/server/db';
import { notifyAddress, sendMail } from '@/lib/server/email';
import {
  applicantConfirmation,
  applicationNotification,
  contactAcknowledgement,
  contactNotification,
} from '@/lib/server/email-templates';
import { enforceRateLimit } from '@/lib/server/rate-limit';
import { ADMISSION_SESSION } from '@/lib/site';
import { getElectiveOptions } from '@/lib/subjects';

const REF_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const newReference = () =>
  `OFJC-${String(new Date().getFullYear()).slice(2)}-${Array.from({ length: 6 }, () => REF_ALPHABET[randomInt(REF_ALPHABET.length)]).join('')}`;

/** Bots that fill the hidden honeypot get a convincing but empty success. */
const isBot = (honeypot?: string) => Boolean(honeypot && honeypot.trim());

const serverError = (cause: unknown): never => {
  if (cause instanceof ActionError) throw cause;
  console.error(cause);
  throw new ActionError({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'We could not save your submission. Please try again, or call the college office.',
  });
};

export const server = {
  submitApplication: defineAction({
    accept: 'form',
    input: applicationSchema,
    handler: async (input, context) => {
      if (isBot(input.website)) return { reference: newReference() };
      await enforceRateLimit('application', context.clientAddress).catch(serverError);

      if (input.classApplied === 'XI' && input.stream) {
        const allowed = (await getElectiveOptions())[input.stream];
        const unknown = input.electives.filter((s) => !allowed.includes(s));
        if (unknown.length) {
          throw new ActionError({
            code: 'BAD_REQUEST',
            message: `Not offered in this stream: ${unknown.join(', ')}`,
          });
        }
      }

      const reference = newReference();
      const a = input;
      const uploads = [
        { kind: 'photo', file: a.photo },
        { kind: 'marksheet', file: a.marksheet },
      ].filter((u): u is { kind: string; file: File } => u.file instanceof File);

      try {
        await db().begin(async (sql) => {
          const [row] = await sql<[{ id: string }]>`
            insert into applications (
              reference, session, class_applied, stream, medium, mil_subject, electives, hostel,
              full_name, date_of_birth, gender, caste, religion, tea_garden, email, student_phone,
              village, post_office, district, state, pin,
              father_name, father_phone, mother_name, mother_phone, guardian_name, guardian_phone,
              school_name, school_address, board, board_other, passing_year, roll_code, roll_number,
              total_marks, percentage, division, declaration_at
            ) values (
              ${reference}, ${ADMISSION_SESSION}, ${a.classApplied}, ${a.stream ?? null}, ${a.medium},
              ${a.mil ?? null}, ${a.electives}, ${a.hostel},
              ${a.fullName}, ${a.dateOfBirth}, ${a.gender}, ${a.caste}, ${a.religion ?? null},
              ${a.teaGarden === 'yes'}, ${a.email}, ${a.studentPhone ?? null},
              ${a.village}, ${a.postOffice}, ${a.district}, ${a.state}, ${a.pin},
              ${a.fatherName}, ${a.fatherPhone ?? null}, ${a.motherName}, ${a.motherPhone ?? null},
              ${a.guardianName ?? null}, ${a.guardianPhone ?? null},
              ${a.schoolName}, ${a.schoolAddress}, ${a.board}, ${a.boardOther ?? null}, ${a.passingYear},
              ${a.rollCode}, ${a.rollNumber}, ${a.totalMarks}, ${a.percentage}, ${a.division}, now()
            )
            returning id
          `;
          for (const { kind, file } of uploads) {
            const data = Buffer.from(await file.arrayBuffer());
            await sql`
              insert into application_documents (application_id, kind, file_name, mime_type, size_bytes, data)
              values (${row.id}, ${kind}, ${file.name.slice(0, 200)}, ${file.type}, ${file.size}, ${data})
            `;
          }
        });
      } catch (e) {
        serverError(e);
      }

      // Emails never block a saved application.
      const confirmation = applicantConfirmation(a, reference, ADMISSION_SESSION);
      const notify = notifyAddress();
      const notification = applicationNotification(
        a,
        reference,
        uploads.map((u) => u.kind),
      );
      await Promise.allSettled([
        sendMail({ to: a.email, ...confirmation }),
        notify
          ? sendMail({ to: notify, replyTo: a.email, ...notification })
          : Promise.resolve(false),
      ]);

      return { reference };
    },
  }),

  sendContactMessage: defineAction({
    accept: 'form',
    input: contactSchema,
    handler: async (input, context) => {
      if (isBot(input.website)) return { ok: true };
      await enforceRateLimit('contact', context.clientAddress).catch(serverError);

      try {
        await db()`
          insert into contact_messages (first_name, last_name, email, phone, message)
          values (${input.firstName}, ${input.lastName ?? null}, ${input.email}, ${input.phone ?? null}, ${input.message})
        `;
      } catch (e) {
        serverError(e);
      }

      const notify = notifyAddress();
      await Promise.allSettled([
        sendMail({ to: input.email, ...contactAcknowledgement(input) }),
        notify
          ? sendMail({ to: notify, replyTo: input.email, ...contactNotification(input) })
          : Promise.resolve(false),
      ]);
      return { ok: true };
    },
  }),
};
