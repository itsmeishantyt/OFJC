/**
 * Browser helpers that apply a shared Zod schema to a <form>.
 * Reads values the same way Astro Actions do on the server (arrays via
 * getAll, booleans via presence, numbers via Number) so client and server agree.
 */
import { z } from 'astro/zod';

type Shape = Record<string, z.core.$ZodType>;

/** Peel optional/default/nullable/pipe wrappers to reach the base type. */
function baseType(schema: z.core.$ZodType): z.core.$ZodType {
  let s = schema;
  for (;;) {
    if (
      s instanceof z.core.$ZodOptional ||
      s instanceof z.core.$ZodNullable ||
      s instanceof z.core.$ZodDefault
    ) {
      s = s._zod.def.innerType;
    } else if (s instanceof z.core.$ZodPipe) {
      const inner = s._zod.def.in;
      // z.preprocess = pipe(transform, schema): the real type is on the "out" side.
      s = inner instanceof z.core.$ZodTransform ? s._zod.def.out : inner;
    } else {
      return s;
    }
  }
}

export function readValues(form: HTMLFormElement, shape: Shape): Record<string, unknown> {
  const data = new FormData(form);
  const values: Record<string, unknown> = {};
  for (const [key, schema] of Object.entries(shape)) {
    const type = baseType(schema);
    if (type instanceof z.core.$ZodArray) {
      values[key] = data.getAll(key);
    } else if (type instanceof z.core.$ZodBoolean) {
      values[key] = data.has(key);
    } else {
      const raw = data.get(key);
      if (raw === null || raw === '') values[key] = undefined;
      else if (type instanceof z.core.$ZodNumber) values[key] = Number(raw);
      else values[key] = raw;
    }
  }
  return values;
}

/** Field name → first error message. */
export type FieldErrors = Record<string, string>;

export function issuesToErrors(issues: readonly z.core.$ZodIssue[]): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? '');
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

/** Writes messages into [data-error-for] slots and toggles aria-invalid. */
export function showErrors(form: HTMLFormElement, errors: FieldErrors, scope: ParentNode = form) {
  scope.querySelectorAll<HTMLElement>('[data-error-for]').forEach((slot) => {
    const name = slot.dataset.errorFor!;
    const message = errors[name] ?? '';
    slot.textContent = message;
    form.querySelectorAll<HTMLElement>(`[name="${CSS.escape(name)}"]`).forEach((el) => {
      if (message) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
    });
  });
}

export function focusFirstError(form: HTMLFormElement, errors: FieldErrors) {
  const first = Object.keys(errors)[0];
  if (!first) return;
  form.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`)?.focus();
}

/** Server input errors arrive as { field: string[] }. */
export const serverFieldErrors = (fields: Record<string, string[] | undefined>): FieldErrors =>
  Object.fromEntries(
    Object.entries(fields)
      .filter(([, msgs]) => msgs?.length)
      .map(([k, msgs]) => [k, msgs![0]]),
  );
