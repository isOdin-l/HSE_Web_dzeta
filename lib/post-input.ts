import { PostInput, type PostInputType } from './schema';

export type ParseResult =
  | { ok: true; value: PostInputType }
  | { ok: false; error: string };

/**
 * TODO 1 (10–15 минут). PostInput.safeParse:
 * успех → { ok: true, value }, ошибка → { ok: false, error: issues[0].message }.
 * Тесты: lib/post-input.test.ts.
 */
export function parsePost(_raw: unknown): ParseResult {
  const parsed = PostInput.safeParse(_raw)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "invalid request" }
  }
  return { ok: true, value: parsed.data };
}
