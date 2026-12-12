import { MessageInput, type MessageInputType } from './schema';

export type ParseResult =
  | { ok: true; value: MessageInputType }
  | { ok: false; error: string };

export function parseMessage(_raw: unknown): ParseResult {
  const parsed = MessageInput.safeParse(_raw)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "invalid request" }
  }
  return { ok: true, value: parsed.data };
}
