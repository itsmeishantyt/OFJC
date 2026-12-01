/**
 * Progressive enhancement for the admission form: steps, live subject rules,
 * review summary, and submission through the Astro Action.
 */
import { actions, isInputError } from 'astro:actions';
import {
  focusFirstError,
  issuesToErrors,
  readValues,
  serverFieldErrors,
  showErrors,
  type FieldErrors,
} from '@/lib/client/form';
import {
  APPLICATION_STEPS,
  ELECTIVE_COUNT,
  applicationFields,
  crossFieldIssues,
} from '@/lib/schemas/application';

const stepOf = (field: string) =>
  APPLICATION_STEPS.findIndex((s) => (s.fields as readonly string[]).includes(field));

export function initApplicationForm(form: HTMLFormElement) {
  document.documentElement.classList.add('js');

  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const progress = [...form.querySelectorAll<HTMLElement>('[data-progress-item]')];
  const status = form.querySelector<HTMLElement>('[data-step-status]')!;
  const alertBox = form.querySelector<HTMLElement>('[data-form-alert]')!;
  const prev = form.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  let current = 0;

  /* ---------- validation ---------- */

  /** Field errors for one step, or for the whole form when no step is given. */
  const validate = (stepIndex?: number): FieldErrors => {
    const values = readValues(form, applicationFields.shape);
    const result = applicationFields.safeParse(values);
    const errors: FieldErrors = {
      ...Object.fromEntries(crossFieldIssues(values).map((i) => [i.field, i.message])),
      ...(result.success ? {} : issuesToErrors(result.error.issues)),
    };
    if (stepIndex === undefined) return errors;
    const fields = APPLICATION_STEPS[stepIndex].fields as readonly string[];
    return Object.fromEntries(Object.entries(errors).filter(([k]) => fields.includes(k)));
  };

  /* ---------- steps ---------- */

  const show = (index: number, focus = true) => {
    current = index;
    steps.forEach((s, i) => s.toggleAttribute('data-active', i === index));
    progress.forEach((p, i) => {
      p.toggleAttribute('data-done', i < index);
      if (i === index) p.setAttribute('aria-current', 'step');
      else p.removeAttribute('aria-current');
    });
    const last = index === steps.length - 1;
    prev.hidden = index === 0;
    next.hidden = last;
    submit.hidden = !last;
    if (last) renderSummary();
    status.textContent = `Step ${index + 1} of ${steps.length}: ${APPLICATION_STEPS[index].title}`;
    if (focus) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      steps[index]
        .querySelector<HTMLElement>('input:not([type=hidden]), select, textarea')
        ?.focus({ preventScroll: true });
    }
  };

  next.addEventListener('click', () => {
    const errors = validate(current);
    showErrors(form, errors, steps[current]);
    if (Object.keys(errors).length) return focusFirstError(form, errors);
    show(current + 1);
  });
  prev.addEventListener('click', () => show(current - 1));

  /* ---------- course rules ---------- */

  const xiOnly = form.querySelector<HTMLElement>('[data-xi-only]')!;
  const electiveGroups = [...form.querySelectorAll<HTMLElement>('[data-electives-for]')];
  const count = form.querySelector<HTMLElement>('[data-elective-count]')!;

  const syncCourse = () => {
    const data = new FormData(form);
    const isXI = data.get('classApplied') !== 'IX';
    const stream = data.get('stream');
    xiOnly.hidden = !isXI;
    electiveGroups.forEach((group) => {
      const active = isXI && group.dataset.electivesFor === stream;
      group.hidden = !active;
      group.querySelectorAll('input').forEach((input) => {
        input.disabled = !active;
        if (!active) input.checked = false;
      });
    });
    const chosen = form.querySelectorAll('input[name="electives"]:checked').length;
    count.textContent = stream
      ? `${chosen} of ${ELECTIVE_COUNT} chosen.${stream === 'commerce' ? ' Include Accountancy and Business Studies.' : ''}`
      : 'Choose a stream to see its subjects.';
  };
  form.addEventListener('change', (e) => {
    const name = (e.target as HTMLInputElement).name;
    if (['classApplied', 'stream', 'electives'].includes(name)) syncCourse();
    // Clear a field's error as soon as it changes.
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${CSS.escape(name)}"]`);
    if (slot?.textContent)
      showErrors(form, { ...validate(stepOf(name)) }, slot.parentElement ?? form);
  });

  /* ---------- review summary ---------- */

  const labelFor = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) =>
    el
      .closest('fieldset[data-choice-group]')
      ?.querySelector('legend')
      ?.firstChild?.textContent?.trim() ??
    form.querySelector(`label[for="${el.id}"]`)?.firstChild?.textContent?.trim() ??
    el.name;

  /** Human-readable value of a control, or '' when it has none. */
  const displayValue = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string => {
    if (el instanceof HTMLSelectElement)
      return el.value ? (el.selectedOptions[0]?.textContent ?? '') : '';
    if (el instanceof HTMLInputElement && el.type === 'file') return el.files?.[0]?.name ?? '';
    if (el instanceof HTMLInputElement && el.type === 'checkbox') return el.checked ? el.value : '';
    if (el instanceof HTMLInputElement && el.type === 'radio') {
      if (!el.checked) return '';
      return el.closest('label')?.querySelector('span > span')?.textContent?.trim() ?? el.value;
    }
    return el.value.trim();
  };

  const renderSummary = () => {
    summary.replaceChildren();
    steps.slice(0, -1).forEach((step, i) => {
      const rows = new Map<string, string[]>();
      step
        .querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select, textarea')
        .forEach((el) => {
          if (el.disabled || el.closest('[hidden]') || el.name === 'website') return;
          const value = displayValue(el);
          if (!value) return;
          const label = labelFor(el);
          rows.set(label, [...(rows.get(label) ?? []), value]);
        });
      const section = document.createElement('section');
      section.className = 'border-b border-line py-4 first:pt-0 last:border-0 last:pb-0';
      const heading = document.createElement('div');
      heading.className = 'flex items-center justify-between gap-4';
      const h = document.createElement('h3');
      h.className = 'font-display text-body font-bold text-navy-950';
      h.textContent = APPLICATION_STEPS[i].title;
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className =
        'text-body-sm font-semibold text-navy-950 underline decoration-yellow-400 decoration-2 underline-offset-4';
      edit.textContent = `Edit ${APPLICATION_STEPS[i].title.toLowerCase()}`;
      edit.addEventListener('click', () => show(i));
      heading.append(h, edit);
      const dl = document.createElement('dl');
      dl.className = 'mt-3 grid gap-x-6 gap-y-1 text-body-sm sm:grid-cols-[14rem_1fr]';
      rows.forEach((values, label) => {
        const dt = document.createElement('dt');
        dt.className = 'text-muted';
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.className = 'font-semibold text-navy-950';
        dd.textContent = values.join(', ');
        dl.append(dt, dd);
      });
      if (!rows.size) {
        const none = document.createElement('p');
        none.className = 'mt-2 text-body-sm text-muted';
        none.textContent = 'Nothing entered.';
        section.append(heading, none);
      } else section.append(heading, dl);
      summary.append(section);
    });
  };

  /* ---------- submit ---------- */

  const goToErrors = (errors: FieldErrors) => {
    showErrors(form, errors);
    const firstStep = Math.min(
      ...Object.keys(errors)
        .map(stepOf)
        .filter((i) => i >= 0),
    );
    if (Number.isFinite(firstStep)) show(firstStep);
    focusFirstError(form, errors);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBox.classList.add('hidden');
    const errors = validate();
    if (Object.keys(errors).length) return goToErrors(errors);

    submit.disabled = true;
    submit.textContent = 'Submitting…';
    const { data, error } = await actions.submitApplication(new FormData(form));
    if (data) {
      window.location.assign(`/admissions/apply/success?ref=${encodeURIComponent(data.reference)}`);
      return;
    }
    submit.disabled = false;
    submit.textContent = 'Submit application';
    if (isInputError(error))
      return goToErrors(serverFieldErrors(error.fields as Record<string, string[]>));
    alertBox.textContent =
      error?.message || 'Something went wrong. Please try again, or call the college office.';
    alertBox.classList.remove('hidden');
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  syncCourse();
  show(0, false);
}
