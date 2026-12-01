import { type ActionError, isInputError } from 'astro:actions';

/** Flat list of messages from an action error, for no-JavaScript error summaries. */
export function actionErrorMessages(error: ActionError | undefined): string[] {
  if (!error) return [];
  if (isInputError(error)) {
    return Object.values(error.fields).flatMap(
      (messages) => (messages as string[] | undefined) ?? [],
    );
  }
  return [error.message];
}
