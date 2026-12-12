export function formatSse(_payload: unknown): string {
  return `data: ${JSON.stringify(_payload)}`+`\n\n`;
}

export const SSE_HEADERS = {
  'Content-Type': 'text/event-stream',
  'Cache-Control': 'no-cache, no-transform',
  Connection: 'keep-alive',
} as const;
